import {
  Component,
  ElementRef,
  Input,
  OnInit,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { FormArray, FormControl } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil, tap } from 'rxjs';
import { BaseComponent } from 'src/app/core/components/base.component';
import { Confirmable } from 'src/app/core/decorators/confirmable.decorator';
import { ToastNotif } from 'src/app/core/decorators/toast.decorator';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';
import { UploadFileService } from 'src/app/core/services/upload-file.service';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editor-custom',
  templateUrl: './editor-custom.component.html',
  styleUrls: ['./editor-custom.component.css'],
})
export class EditorCustomComponent extends BaseComponent implements OnInit {
  @ViewChildren('textarea') textareaElements: QueryList<ElementRef>;

  @Input()
  public contentForm = new FormArray<FormControl>([new FormControl('')]);

  @Input()
  public isRequired: boolean = false;

  @Input()
  public isEditable: boolean = true;

  @Input()
  public title: string = 'Description';

  @Input()
  public control = new FormControl();

  @Input()
  public isGuidance = false;

  private readonly unsubscribe$: Subject<void> = new Subject();

  linkUrl = environment.mediaUrl;
  enterContent = [];
  focusIndex: number = null;
  selectedImage: File;
  userInfo: PersonalInformationDTO;
  isEditImage: boolean = false;
  isLoadingUpload: boolean = false;

  constructor(
    private readonly localStorageService: LocalstorageService,
    private readonly uploadFileService: UploadFileService
  ) {
    super();
  }

  ngOnInit(): void {
    this.getUserDataFromLocalStorage();
  }

  getUserDataFromLocalStorage(): void {
    let _userInfo: any = {
      ...this.localStorageService.getData(LocalServiceEnum.USER_INFO),
    };
    this.userInfo = JSON.parse(_userInfo._result);
  }

  focusTextarea(index: number): void {
    if (
      index >= 0 &&
      this.textareaElements! &&
      this.textareaElements?.length > index
    ) {
      this.textareaElements.toArray()[index].nativeElement?.focus();
    }
  }

  changeFocusIndex(index: number): void {
    this.focusIndex = index;
    console.log('focus index', this.focusIndex);
  }

  onBlur(): void {
    this.focusIndex = null;
    console.log('focus index', this.focusIndex);
  }

  checkFileType(content: string | File): boolean {
    if (typeof content === 'string') {
      return false;
    } else {
      return true;
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to reset this description?',
    icon: 'question',
  })
  resetForm(): void {
    this.contentForm.clear();
    this.contentForm.push(new FormControl(''));
  }

  handleKey(event: any, index: number): void {
    if (
      event.key === 'Backspace' &&
      this.contentForm.getRawValue()?.length > 1
    ) {
      console.log('delete hitted');
      if (this.contentForm.getRawValue()[index]?.length === 0) {
        console.log('delete line');
        this.contentForm.removeAt(index);
        this.focusTextarea(index - 1);
      }
    }

    // if (event.key === 'Enter') {
    //   console.log('enter hitted')
    //   event.preventDefault();
    //   if (this.contentForm.value[0] !== '') {
    //     this.contentForm.insert(index + 1, new FormControl(''))
    //     setTimeout(() => {
    //       if (this.contentForm.getRawValue()[index + 1] === '') {
    //         this.focusTextarea(index + 1)
    //       }
    //     })
    //   }
    // }
  }

  async onDocumentUploaded(event: any, index: number): Promise<void> {
    console.log('upload image', event);
    if (event.target.files != null) {
      if (
        event.target.files[0].type !== 'image/png' &&
        event.target.files[0].type !== 'image/jpeg' &&
        event.target.files[0].type !== 'image/jpg'
      ) {
        Swal.fire({
          title: 'Alert!',
          html: 'the file should be in image format, please make sure to insert image file type',
          // icon: 'success',
          confirmButtonColor: '#1F569D',
        });
      } else if (event.target.files[0].size > 5000000) {
        Swal.fire({
          title: 'Alert!',
          html: 'the file should not exceed the limited size of 5 mb',
          // icon: 'success',
          confirmButtonColor: '#1F569D',
        });
      } else {
        this.uploadFile('edit', event, index);
      }
    }
  }

  onAddImage(event: any): void {
    console.log('Add image', event);
    if (event.target.files != null) {
      if (
        event.target.files[0].type !== 'image/png' &&
        event.target.files[0].type !== 'image/jpeg' &&
        event.target.files[0].type !== 'image/jpg'
      ) {
        Swal.fire({
          title: 'Alert!',
          html: 'the file should be in image format, please make sure to insert image file type',
          // icon: 'success',
          confirmButtonColor: '#1F569D',
        });
      } else if (event.target.files[0].size > 5000000) {
        Swal.fire({
          title: 'Alert!',
          html: 'the file should not exceed the limited size of 5 mb',
          // icon: 'success',
          confirmButtonColor: '#1F569D',
        });
      } else {
        this.uploadFile('create', event);
      }
    }
  }

  uploadFile(action: string, event: any, index?: number) {
    this.isLoadingUpload = true;
    const formData = new FormData();
    this.selectedImage = event.target.files[0];

    formData.append('file', this.selectedImage);
    formData.append('projectName', 'prisma');
    formData.append('projectUser', this.userInfo.personalNumber);
    formData.append('publicStatus', 'public');

    this.uploadFileService
      .storeData(formData)
      .pipe(
        tap({
          next: (val) => {
            this.isLoadingUpload = false;
            const value = new FormControl(
              environment.mediaUrl +
                '/preview/' +
                val.file.filename +
                '?full_size=true'
            );
            if (action === 'create') {
              if (this.focusIndex === null) {
                this.contentForm.push(value);
                this.contentForm.push(new FormControl(''));
              } else {
                this.contentForm.insert(this.focusIndex + 1, value);
                this.contentForm.insert(
                  this.focusIndex + 2,
                  new FormControl('')
                );
              }
            } else {
              this.contentForm?.controls[index].patchValue(value.value);
            }
          },
          error: (error) => {
            this.isLoadingUpload = false;
            ToastNotif('error', 'Upload image failed');
          },
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  addLine(): void {
    this.contentForm.push(new FormControl(''));
  }

  deleteImage(index: number): void {
    this.contentForm.removeAt(index);
  }
}
