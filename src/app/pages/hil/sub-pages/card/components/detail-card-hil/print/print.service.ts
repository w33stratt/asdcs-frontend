import { Injectable } from '@angular/core';

import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
import * as moment from 'moment';
import { PersonalInformationDTO } from 'src/app/core/dtos/personal-information-dto';
import { ListCardHilDTO } from 'src/app/pages/hil/dto/card-list-hil.dto';
import { BaseComponent } from 'src/app/core/components/base.component';
import { DatePipe } from '@angular/common';

@Injectable()
export class PrintService extends BaseComponent {
  constructor(private datePipe: DatePipe) {
    super();
  }

  public print(user: PersonalInformationDTO, detail: ListCardHilDTO): void {
    const docDefinition = {
      header: {
        style: 'header',
        columns: [
          {
            width: '50%',
            columnGap: 5,
            columns: [
              {
                width: 'auto',
                text: 'User : ',
                style: 'objectName',
              },
              {
                width: '*',
                text: user.personalName ?? '-',
              },
            ],
          },
          {
            width: '50%',
            text: moment().format('DD/MM/YYYY'),
            alignment: 'right',
          },
        ],
        columnGap: 5,
        margin: [30, 20, 40, 0],
      },

      footer: function (currentPage, pageCount) {
        return {
          margin: 10,
          columns: [
            {
              fontSize: 9,
              text: [
                {
                  text: '_________________________________________' + '\n',
                  margin: [0, 20],
                },
                {
                  text:
                    '© GMF Aeroasia. ' +
                    currentPage.toString() +
                    ' of ' +
                    pageCount +
                    (pageCount > 1 ? ' Pages' : ' Page'),
                },
              ],
              alignment: 'right',
            },
          ],
        };
      },

      content: [
        {
          text: 'HOLD ITEM LIST MANAGEMENT - REPORT',
          style: 'title',
        },
        {
          columns: [
            {
              width: 'auto',
              text: 'Job ID  :  ',
              style: 'objectName',
            },
            {
              width: '*',
              text:
                detail.hilItemId && detail.hilItemId !== ''
                  ? detail.hilItemId
                  : '-',
            },
          ],
          columnGap: 5,
          margin: [0, 20, 0, 5],
        },
        {
          columns: [
            {
              width: 'auto',
              text: 'Date of Occurence  :  ',
              style: 'objectName',
            },
            {
              width: '*',
              text:
                detail.dateOccur && detail.dateOccur !== ''
                  ? this.datePipe.transform(
                      detail.dateOccur,
                      'yyyy-MM-dd HH:mm:ss'
                    )
                  : '-',
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'A / C Types  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.aircraftType && detail.aircraftType !== ''
                      ? detail.aircraftType
                      : '-',
                },
              ],
            },
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'A / C Regs  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.aircraftRegistration &&
                    detail.aircraftRegistration !== ''
                      ? detail.aircraftRegistration
                      : '-',
                },
              ],
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: 'auto',
              text: 'Flight No  :  ',
              style: 'objectName',
            },
            {
              width: '*',
              text:
                detail.flightNumber && detail.flightNumber !== ''
                  ? detail.flightNumber
                  : '-',
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'ATA  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.ataNumber && detail.ataNumber !== ''
                      ? detail.ataNumber
                      : '-',
                },
              ],
            },
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Sub ATA  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.subAtaNumber && detail.subAtaNumber !== ''
                      ? detail.subAtaNumber
                      : '-',
                },
              ],
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Ref  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.reference && detail.reference !== ''
                      ? detail.reference
                      : '-',
                },
              ],
            },
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Seq. No  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.seqNumber && detail.seqNumber !== ''
                      ? detail.seqNumber
                      : '-',
                },
              ],
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: 'auto',
              text: 'Subject  :  ',
              style: 'objectName',
            },
            {
              width: '*',
              text:
                detail.hilSubject && detail.hilSubject !== ''
                  ? detail.hilSubject
                  : '-',
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: 'auto',
              text: 'Description  :  ',
              style: 'objectName',
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: 'auto',
              text:
                detail.description && detail.description !== ''
                  ? detail.description
                  : '-',
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Reason  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.listFollowOn && detail.listFollowOn.length > 0
                      ? detail.listFollowOn[0].reasonDescription ?? '-'
                      : '-',
                },
              ],
            },
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Category  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.categoryDescription &&
                    detail.categoryDescription !== ''
                      ? detail.categoryDescription
                      : '-',
                },
              ],
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Station  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.station && detail.station !== ''
                      ? detail.station
                      : '-',
                },
              ],
            },
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Ref DDG  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.ddgReference && detail.ddgReference !== ''
                      ? detail.ddgReference
                      : '-',
                },
              ],
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Status  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.statusDescription && detail.statusDescription !== ''
                      ? detail.statusDescription
                      : '-',
                },
              ],
            },
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Due Date  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.dueDate && detail.dueDate !== ''
                      ? this.datePipe.transform(
                          detail.dueDate,
                          'yyyy-MM-dd HH:mm:ss'
                        )
                      : '-',
                },
              ],
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Station Close  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.stationClose && detail.stationClose !== ''
                      ? detail.stationClose
                      : '-',
                },
              ],
            },
            {
              width: '50%',
              columns: [
                {
                  width: 'auto',
                  text: 'Date Close  :  ',
                  style: 'objectName',
                },
                {
                  width: '*',
                  text:
                    detail.dateClose && detail.dateClose !== ''
                      ? this.datePipe.transform(
                          detail.dateClose,
                          'yyyy-MM-dd HH:mm:ss'
                        )
                      : '-',
                },
              ],
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          columns: [
            {
              width: 'auto',
              text: 'Updated By  :  ',
              style: 'objectName',
            },
            {
              width: '*',
              text: '-',
            },
          ],
          columnGap: 5,
          margin: [0, 0, 0, 5],
        },
        {
          style: 'table',
          layout: 'noBorders',
          table: {
            dontBreakRows: true,
            widths: ['*', '*', '*'],
            body: [
              [{}, {}, {}],
              ['', '', ''],
            ],
          },
        },
      ],

      styles: {
        title: {
          fontSize: 18,
          bold: true,
          alignment: 'center',
          margin: [0, 30, 0, 0],
        },
        objectName: {
          bold: true,
        },
        table: {
          margin: [0, 10, 0, 0],
        },
      },
    };

    if (detail.listFollowOn && detail.listFollowOn.length > 0) {
      const followOnRows = detail.listFollowOn.map((data) => {
        const row = [
          {
            layout: 'noBorders',
            table: {
              widths: ['*', '*', '*'],
              dontBreakRows: false,
              body: [
                [
                  {
                    columns: [
                      {
                        text: 'Date Follow On : ',
                        width: 'auto',
                        style: 'objectName',
                      },
                      {
                        width: '*',
                        text:
                          data.createdAt && data.createdAt !== ''
                            ? this.datePipe.transform(
                                data.createdAt,
                                'dd/MM/yyyy',
                                '+0000'
                              )
                            : '-',
                      },
                    ],
                    columnGap: 5,
                    colSpan: 3,
                  },
                  {},
                  {},
                ],
                [
                  {
                    columns: [
                      {
                        text: 'Unit : ',
                        style: 'objectName',
                        width: 'auto',
                      },
                      {
                        width: '*',
                        text:
                          data.authorUnit && data.authorUnit !== ''
                            ? data.authorUnit
                            : '-',
                      },
                    ],
                    columnGap: 5,
                  },
                  {
                    columns: [
                      {
                        text: 'Name : ',
                        style: 'objectName',
                        width: 'auto',
                      },
                      {
                        width: '*',
                        text:
                          data.authorName && data.authorName !== ''
                            ? data.authorName
                            : '-',
                      },
                    ],
                    columnGap: 5,
                  },
                  {
                    columns: [
                      {
                        text: 'Next Unit : ',
                        style: 'objectName',
                        width: 'auto',
                      },
                      {
                        width: '*',
                        text:
                          data.nextHandlingUnit && data.nextHandlingUnit !== ''
                            ? data.nextHandlingUnit
                            : '-',
                      },
                    ],
                    columnGap: 5,
                  },
                ],
                [
                  {
                    text: 'Follow On Status : ',
                    style: 'objectName',
                  },
                  {},
                  {},
                ],
                [
                  {
                    text:
                      data.followOnDescription &&
                      data.followOnDescription !== ''
                        ? data.followOnDescription
                        : '-',
                    style: 'objectValue',
                  },
                  {},
                  {},
                ],
                [
                  {
                    columns: [
                      {
                        text: 'Part Name : ',
                        width: 'auto',
                        style: 'objectName',
                      },
                      {
                        width: '*',
                        text:
                          data.partName && data.partName !== ''
                            ? data.partName
                            : '-',
                      },
                    ],
                    columnGap: 5,
                    colSpan: 3,
                  },
                  {},
                  {},
                ],
                [
                  {
                    columns: [
                      {
                        text: 'Part Number : ',
                        width: 'auto',
                        style: 'objectName',
                      },
                      {
                        width: '*',
                        text:
                          data.partNumber && data.partNumber !== ''
                            ? data.partNumber
                            : '-',
                      },
                    ],
                    columnGap: 5,
                    colSpan: 3,
                  },
                  {},
                  {},
                ],
                [
                  {
                    columns: [
                      {
                        text: 'SN-In : ',
                        width: 'auto',
                        style: 'objectName',
                      },
                      {
                        width: '*',
                        text: data.snIn && data.snIn !== '' ? data.snIn : '-',
                      },
                    ],
                    columnGap: 5,
                    colSpan: 3,
                  },
                  {},
                  {},
                ],
                [
                  {
                    columns: [
                      {
                        text: 'SN-Out : ',
                        width: 'auto',
                        style: 'objectName',
                      },
                      {
                        width: '*',
                        text:
                          data.snOut && data.snOut !== '' ? data.snOut : '-',
                      },
                    ],
                    columnGap: 5,
                    colSpan: 3,
                  },
                  {},
                  {},
                ],
              ],
            },
            colSpan: 3,
          },
          {},
          {},
        ];
        return [...row];
      });

      docDefinition.content.push({
        style: 'table',
        layout: '',
        table: {
          dontBreakRows: true,
          widths: ['*', '*', '*'],
          body: [
            [
              {
                text: 'Number of Follow On : ' + detail.listFollowOn.length,
                colSpan: 3,
                alignment: 'center',
              },
              {},
              {},
            ],
            ...followOnRows,
          ],
        },
      });
    } else {
      docDefinition.content.push({
        style: 'table',
        layout: '',
        table: {
          dontBreakRows: true,
          widths: ['*', '*', '*'],
          body: [
            [
              {
                text: 'Number of Follow On : 0',
                colSpan: 3,
                alignment: 'center',
              },
              {},
              {},
            ],
            [
              {
                text: 'No Data',
                colSpan: 3,
                alignment: 'center',
              },
              {},
              {},
            ],
          ],
        },
      });
    }

    pdfMake.vfs = pdfFonts.pdfMake.vfs;
    pdfMake.createPdf(docDefinition).print();
  }
}
