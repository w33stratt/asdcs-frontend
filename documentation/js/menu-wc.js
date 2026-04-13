'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">tms-frontend</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-AppModule-3442be5b4460f177b7adb3d10b42fda2056e4f9490886e416a75c65b3408dd96dab241ccb498fa94469eeee7b045baa8a68a5b966769275172c83c4cd87f90b2"' : 'data-bs-target="#xs-components-links-module-AppModule-3442be5b4460f177b7adb3d10b42fda2056e4f9490886e416a75c65b3408dd96dab241ccb498fa94469eeee7b045baa8a68a5b966769275172c83c4cd87f90b2"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-AppModule-3442be5b4460f177b7adb3d10b42fda2056e4f9490886e416a75c65b3408dd96dab241ccb498fa94469eeee7b045baa8a68a5b966769275172c83c4cd87f90b2"' :
                                            'id="xs-components-links-module-AppModule-3442be5b4460f177b7adb3d10b42fda2056e4f9490886e416a75c65b3408dd96dab241ccb498fa94469eeee7b045baa8a68a5b966769275172c83c4cd87f90b2"' }>
                                            <li class="link">
                                                <a href="components/AppComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-3442be5b4460f177b7adb3d10b42fda2056e4f9490886e416a75c65b3408dd96dab241ccb498fa94469eeee7b045baa8a68a5b966769275172c83c4cd87f90b2"' : 'data-bs-target="#xs-injectables-links-module-AppModule-3442be5b4460f177b7adb3d10b42fda2056e4f9490886e416a75c65b3408dd96dab241ccb498fa94469eeee7b045baa8a68a5b966769275172c83c4cd87f90b2"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-3442be5b4460f177b7adb3d10b42fda2056e4f9490886e416a75c65b3408dd96dab241ccb498fa94469eeee7b045baa8a68a5b966769275172c83c4cd87f90b2"' :
                                        'id="xs-injectables-links-module-AppModule-3442be5b4460f177b7adb3d10b42fda2056e4f9490886e416a75c65b3408dd96dab241ccb498fa94469eeee7b045baa8a68a5b966769275172c83c4cd87f90b2"' }>
                                        <li class="link">
                                            <a href="injectables/LoadingService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LoadingService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AppRoutingModule.html" data-type="entity-link" >AppRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/CoreModule.html" data-type="entity-link" >CoreModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/HomeModule.html" data-type="entity-link" >HomeModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-HomeModule-e0c3c7b47e0a4e880720516c17af1262d4a3f0b1b994cdd210022aca760017011b0efb3841af14b6d52ae929b84fd48db0b28ecf09f2e32915abee41f9ebe7e3"' : 'data-bs-target="#xs-components-links-module-HomeModule-e0c3c7b47e0a4e880720516c17af1262d4a3f0b1b994cdd210022aca760017011b0efb3841af14b6d52ae929b84fd48db0b28ecf09f2e32915abee41f9ebe7e3"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-HomeModule-e0c3c7b47e0a4e880720516c17af1262d4a3f0b1b994cdd210022aca760017011b0efb3841af14b6d52ae929b84fd48db0b28ecf09f2e32915abee41f9ebe7e3"' :
                                            'id="xs-components-links-module-HomeModule-e0c3c7b47e0a4e880720516c17af1262d4a3f0b1b994cdd210022aca760017011b0efb3841af14b6d52ae929b84fd48db0b28ecf09f2e32915abee41f9ebe7e3"' }>
                                            <li class="link">
                                                <a href="components/AddEffectivityModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AddEffectivityModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/AddToolMasterModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AddToolMasterModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/AddToolsByPnModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AddToolsByPnModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/BookingConfirmModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BookingConfirmModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/BookingListComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BookingListComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/BorrowingListComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BorrowingListComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/CheckoutModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CheckoutModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ConfirmationModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ConfirmationModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DashboardComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DashboardComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DetailToolsSearchComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DetailToolsSearchComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/EditToolMasterModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EditToolMasterModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/HomeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HomeComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ImteToolsSearchResultComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ImteToolsSearchResultComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/InputPasswordModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >InputPasswordModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/InputTransitPasswordModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >InputTransitPasswordModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MasterDataComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MasterDataComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MasterToolCardComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MasterToolCardComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PersonnelModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PersonnelModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PrintTransactionComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PrintTransactionComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ToolCardComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ToolCardComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ToolsCardBookingComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ToolsCardBookingComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ToolsCardBorrowingComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ToolsCardBorrowingComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ToolsDataComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ToolsDataComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ToolsHangarSearchResultComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ToolsHangarSearchResultComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TzEquipmentSearchResultComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TzEquipmentSearchResultComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/UploadDocumentModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UploadDocumentModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/WelcomeComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >WelcomeComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-HomeModule-e0c3c7b47e0a4e880720516c17af1262d4a3f0b1b994cdd210022aca760017011b0efb3841af14b6d52ae929b84fd48db0b28ecf09f2e32915abee41f9ebe7e3"' : 'data-bs-target="#xs-injectables-links-module-HomeModule-e0c3c7b47e0a4e880720516c17af1262d4a3f0b1b994cdd210022aca760017011b0efb3841af14b6d52ae929b84fd48db0b28ecf09f2e32915abee41f9ebe7e3"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-HomeModule-e0c3c7b47e0a4e880720516c17af1262d4a3f0b1b994cdd210022aca760017011b0efb3841af14b6d52ae929b84fd48db0b28ecf09f2e32915abee41f9ebe7e3"' :
                                        'id="xs-injectables-links-module-HomeModule-e0c3c7b47e0a4e880720516c17af1262d4a3f0b1b994cdd210022aca760017011b0efb3841af14b6d52ae929b84fd48db0b28ecf09f2e32915abee41f9ebe7e3"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/BorrowingListService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BorrowingListService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/HomeService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HomeService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/MasterDataManagementService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MasterDataManagementService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/MasterDataService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MasterDataService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/MediaService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MediaService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SAPService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SAPService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/StatusService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >StatusService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/StoreService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >StoreService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/ToolDataService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ToolDataService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/ToolEffectivityService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ToolEffectivityService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UserSoeService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UserSoeService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/HomeRoutingModule.html" data-type="entity-link" >HomeRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/ImteModule.html" data-type="entity-link" >ImteModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-ImteModule-8f9f121885874b4fbbf55282d1fd7051c510aaf9daffd8e79308212ea5cfa18218a4a593de3ac28c05baf8a6cdc661f87d03d1a2ca4793d43f46495d55b7d636"' : 'data-bs-target="#xs-components-links-module-ImteModule-8f9f121885874b4fbbf55282d1fd7051c510aaf9daffd8e79308212ea5cfa18218a4a593de3ac28c05baf8a6cdc661f87d03d1a2ca4793d43f46495d55b7d636"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-ImteModule-8f9f121885874b4fbbf55282d1fd7051c510aaf9daffd8e79308212ea5cfa18218a4a593de3ac28c05baf8a6cdc661f87d03d1a2ca4793d43f46495d55b7d636"' :
                                            'id="xs-components-links-module-ImteModule-8f9f121885874b4fbbf55282d1fd7051c510aaf9daffd8e79308212ea5cfa18218a4a593de3ac28c05baf8a6cdc661f87d03d1a2ca4793d43f46495d55b7d636"' }>
                                            <li class="link">
                                                <a href="components/ImteComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ImteComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/ImteRoutingModule.html" data-type="entity-link" >ImteRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/MasterDataManagementModule.html" data-type="entity-link" >MasterDataManagementModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-MasterDataManagementModule-9754fdce1fdf1e6e8e11d9e954be5756321273cd75e1150fb0010bd8965610c463386f0e7af9edad59d81165f8125f5aa99071394e4fa41e17b50692ff81614b"' : 'data-bs-target="#xs-components-links-module-MasterDataManagementModule-9754fdce1fdf1e6e8e11d9e954be5756321273cd75e1150fb0010bd8965610c463386f0e7af9edad59d81165f8125f5aa99071394e4fa41e17b50692ff81614b"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-MasterDataManagementModule-9754fdce1fdf1e6e8e11d9e954be5756321273cd75e1150fb0010bd8965610c463386f0e7af9edad59d81165f8125f5aa99071394e4fa41e17b50692ff81614b"' :
                                            'id="xs-components-links-module-MasterDataManagementModule-9754fdce1fdf1e6e8e11d9e954be5756321273cd75e1150fb0010bd8965610c463386f0e7af9edad59d81165f8125f5aa99071394e4fa41e17b50692ff81614b"' }>
                                            <li class="link">
                                                <a href="components/AddStoreModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AddStoreModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/EditStoreModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EditStoreModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MasterDataManagementComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MasterDataManagementComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MasterDataManagementDashboardComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MasterDataManagementDashboardComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-MasterDataManagementModule-9754fdce1fdf1e6e8e11d9e954be5756321273cd75e1150fb0010bd8965610c463386f0e7af9edad59d81165f8125f5aa99071394e4fa41e17b50692ff81614b"' : 'data-bs-target="#xs-injectables-links-module-MasterDataManagementModule-9754fdce1fdf1e6e8e11d9e954be5756321273cd75e1150fb0010bd8965610c463386f0e7af9edad59d81165f8125f5aa99071394e4fa41e17b50692ff81614b"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-MasterDataManagementModule-9754fdce1fdf1e6e8e11d9e954be5756321273cd75e1150fb0010bd8965610c463386f0e7af9edad59d81165f8125f5aa99071394e4fa41e17b50692ff81614b"' :
                                        'id="xs-injectables-links-module-MasterDataManagementModule-9754fdce1fdf1e6e8e11d9e954be5756321273cd75e1150fb0010bd8965610c463386f0e7af9edad59d81165f8125f5aa99071394e4fa41e17b50692ff81614b"' }>
                                        <li class="link">
                                            <a href="injectables/MasterDataManagementService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MasterDataManagementService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/MasterDataManagementRoutingModule.html" data-type="entity-link" >MasterDataManagementRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/PmiModule.html" data-type="entity-link" >PmiModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-PmiModule-ad1ae94b7ee283a25406bd2e68b6a4bb6f67ce6c95ff8160c557695593e29525bae7d9b6eec7c2048535a9dbcad13fc4edca370adfa5ca958881403372cfa750"' : 'data-bs-target="#xs-components-links-module-PmiModule-ad1ae94b7ee283a25406bd2e68b6a4bb6f67ce6c95ff8160c557695593e29525bae7d9b6eec7c2048535a9dbcad13fc4edca370adfa5ca958881403372cfa750"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-PmiModule-ad1ae94b7ee283a25406bd2e68b6a4bb6f67ce6c95ff8160c557695593e29525bae7d9b6eec7c2048535a9dbcad13fc4edca370adfa5ca958881403372cfa750"' :
                                            'id="xs-components-links-module-PmiModule-ad1ae94b7ee283a25406bd2e68b6a4bb6f67ce6c95ff8160c557695593e29525bae7d9b6eec7c2048535a9dbcad13fc4edca370adfa5ca958881403372cfa750"' }>
                                            <li class="link">
                                                <a href="components/AddEquipmentModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AddEquipmentModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DetailPmiModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DetailPmiModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/EditEquipmentModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EditEquipmentModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/EditPmiModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EditPmiModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/PmiComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PmiComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/PmiRoutingModule.html" data-type="entity-link" >PmiRoutingModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/SharedModule.html" data-type="entity-link" >SharedModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' : 'data-bs-target="#xs-components-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' :
                                            'id="xs-components-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' }>
                                            <li class="link">
                                                <a href="components/AccordionComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AccordionComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/AccordionItemComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AccordionItemComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/AlertComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AlertComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ButtonComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ButtonComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ButtonToggleComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ButtonToggleComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ChipComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ChipComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/DropdownComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DropdownComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/FooterPaginationComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FooterPaginationComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/HeaderbarComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >HeaderbarComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/InputComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >InputComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/LoadingComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >LoadingComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/MainComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MainComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/ModalComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ModalComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/NoDataComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >NoDataComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/RadioButtonComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RadioButtonComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SelectComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SelectComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/SidebarComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SidebarComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/StepperComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >StepperComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/StepperContentComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >StepperContentComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TabComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TabComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TabItemComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TabItemComponent</a>
                                            </li>
                                            <li class="link">
                                                <a href="components/TableComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TableComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' : 'data-bs-target="#xs-injectables-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' :
                                        'id="xs-injectables-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' }>
                                        <li class="link">
                                            <a href="injectables/BorrowingListCartService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BorrowingListCartService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/UserSoeService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UserSoeService</a>
                                        </li>
                                    </ul>
                                </li>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#pipes-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' : 'data-bs-target="#xs-pipes-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' }>
                                            <span class="icon ion-md-add"></span>
                                            <span>Pipes</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="pipes-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' :
                                            'id="xs-pipes-links-module-SharedModule-bdafdf48a952c10fdc3379c42ebe66c402954d1e2507c4f060ead76d6f206035c57babd2c054c038156ad0b614f847259b6e1f38a23bdc297de53aef18b51962"' }>
                                            <li class="link">
                                                <a href="pipes/TitleCasePipe.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TitleCasePipe</a>
                                            </li>
                                            <li class="link">
                                                <a href="pipes/TransformAcronymPipe.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TransformAcronymPipe</a>
                                            </li>
                                        </ul>
                                    </li>
                            </li>
                            <li class="link">
                                <a href="modules/TooltipModule.html" data-type="entity-link" >TooltipModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-TooltipModule-b8def91c65fdd3eacf573b20cc3b7fd4d0a885dd5613c2162dc8cb7cd7bcb2b90d79d2729c64c450d907516c5dbb8b48313daa3457f091058bb131f1cd6b6334"' : 'data-bs-target="#xs-components-links-module-TooltipModule-b8def91c65fdd3eacf573b20cc3b7fd4d0a885dd5613c2162dc8cb7cd7bcb2b90d79d2729c64c450d907516c5dbb8b48313daa3457f091058bb131f1cd6b6334"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-TooltipModule-b8def91c65fdd3eacf573b20cc3b7fd4d0a885dd5613c2162dc8cb7cd7bcb2b90d79d2729c64c450d907516c5dbb8b48313daa3457f091058bb131f1cd6b6334"' :
                                            'id="xs-components-links-module-TooltipModule-b8def91c65fdd3eacf573b20cc3b7fd4d0a885dd5613c2162dc8cb7cd7bcb2b90d79d2729c64c450d907516c5dbb8b48313daa3457f091058bb131f1cd6b6334"' }>
                                            <li class="link">
                                                <a href="components/TooltipComponent.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TooltipComponent</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#directives-links-module-TooltipModule-b8def91c65fdd3eacf573b20cc3b7fd4d0a885dd5613c2162dc8cb7cd7bcb2b90d79d2729c64c450d907516c5dbb8b48313daa3457f091058bb131f1cd6b6334"' : 'data-bs-target="#xs-directives-links-module-TooltipModule-b8def91c65fdd3eacf573b20cc3b7fd4d0a885dd5613c2162dc8cb7cd7bcb2b90d79d2729c64c450d907516c5dbb8b48313daa3457f091058bb131f1cd6b6334"' }>
                                        <span class="icon ion-md-code-working"></span>
                                        <span>Directives</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="directives-links-module-TooltipModule-b8def91c65fdd3eacf573b20cc3b7fd4d0a885dd5613c2162dc8cb7cd7bcb2b90d79d2729c64c450d907516c5dbb8b48313daa3457f091058bb131f1cd6b6334"' :
                                        'id="xs-directives-links-module-TooltipModule-b8def91c65fdd3eacf573b20cc3b7fd4d0a885dd5613c2162dc8cb7cd7bcb2b90d79d2729c64c450d907516c5dbb8b48313daa3457f091058bb131f1cd6b6334"' }>
                                        <li class="link">
                                            <a href="directives/TooltipDirective.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TooltipDirective</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#components-links"' :
                            'data-bs-target="#xs-components-links"' }>
                            <span class="icon ion-md-cog"></span>
                            <span>Components</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="components-links"' : 'id="xs-components-links"' }>
                            <li class="link">
                                <a href="components/ImteDashboardComponent.html" data-type="entity-link" >ImteDashboardComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ImteDataComponent.html" data-type="entity-link" >ImteDataComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NotAuthorizedTemplateGuard.html" data-type="entity-link" >NotAuthorizedTemplateGuard</a>
                            </li>
                            <li class="link">
                                <a href="components/PmiDashboardComponent.html" data-type="entity-link" >PmiDashboardComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PmiDataComponent.html" data-type="entity-link" >PmiDataComponent</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#directives-links"' :
                                'data-bs-target="#xs-directives-links"' }>
                                <span class="icon ion-md-code-working"></span>
                                <span>Directives</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="directives-links"' : 'id="xs-directives-links"' }>
                                <li class="link">
                                    <a href="directives/DynamicAccordionsDirective.html" data-type="entity-link" >DynamicAccordionsDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/DynamicTabsDirective.html" data-type="entity-link" >DynamicTabsDirective</a>
                                </li>
                                <li class="link">
                                    <a href="directives/StepperDirective.html" data-type="entity-link" >StepperDirective</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/AppError.html" data-type="entity-link" >AppError</a>
                            </li>
                            <li class="link">
                                <a href="classes/ArrayUtil.html" data-type="entity-link" >ArrayUtil</a>
                            </li>
                            <li class="link">
                                <a href="classes/BadRequestError.html" data-type="entity-link" >BadRequestError</a>
                            </li>
                            <li class="link">
                                <a href="classes/BaseComponentAbstract.html" data-type="entity-link" >BaseComponentAbstract</a>
                            </li>
                            <li class="link">
                                <a href="classes/CoreComponent.html" data-type="entity-link" >CoreComponent</a>
                            </li>
                            <li class="link">
                                <a href="classes/EntityNotFoundError.html" data-type="entity-link" >EntityNotFoundError</a>
                            </li>
                            <li class="link">
                                <a href="classes/HttpParamsUtil.html" data-type="entity-link" >HttpParamsUtil</a>
                            </li>
                            <li class="link">
                                <a href="classes/LoadingOverlayRef.html" data-type="entity-link" >LoadingOverlayRef</a>
                            </li>
                            <li class="link">
                                <a href="classes/LocalstorageService.html" data-type="entity-link" >LocalstorageService</a>
                            </li>
                            <li class="link">
                                <a href="classes/LoggerService.html" data-type="entity-link" >LoggerService</a>
                            </li>
                            <li class="link">
                                <a href="classes/ModalService.html" data-type="entity-link" >ModalService</a>
                            </li>
                            <li class="link">
                                <a href="classes/ServiceError.html" data-type="entity-link" >ServiceError</a>
                            </li>
                            <li class="link">
                                <a href="classes/TimeoutResponseError.html" data-type="entity-link" >TimeoutResponseError</a>
                            </li>
                            <li class="link">
                                <a href="classes/UnauthorizedError.html" data-type="entity-link" >UnauthorizedError</a>
                            </li>
                            <li class="link">
                                <a href="classes/UserTakenError.html" data-type="entity-link" >UserTakenError</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BorrowingListCartService.html" data-type="entity-link" >BorrowingListCartService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BorrowingListService.html" data-type="entity-link" >BorrowingListService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DateUtil.html" data-type="entity-link" >DateUtil</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/HomeService.html" data-type="entity-link" >HomeService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/HttpService.html" data-type="entity-link" >HttpService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LoadingService.html" data-type="entity-link" >LoadingService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MasterDataManagementService.html" data-type="entity-link" >MasterDataManagementService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MasterDataService.html" data-type="entity-link" >MasterDataService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MediaService.html" data-type="entity-link" >MediaService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PaginatorUtil.html" data-type="entity-link" >PaginatorUtil</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RouteHelperService.html" data-type="entity-link" >RouteHelperService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SAPService.html" data-type="entity-link" >SAPService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SidebarService.html" data-type="entity-link" >SidebarService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/StatusService.html" data-type="entity-link" >StatusService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/StoreService.html" data-type="entity-link" >StoreService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ToolDataService.html" data-type="entity-link" >ToolDataService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ToolEffectivityService.html" data-type="entity-link" >ToolEffectivityService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UserSoeService.html" data-type="entity-link" >UserSoeService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interceptors-links"' :
                            'data-bs-target="#xs-interceptors-links"' }>
                            <span class="icon ion-ios-swap"></span>
                            <span>Interceptors</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="interceptors-links"' : 'id="xs-interceptors-links"' }>
                            <li class="link">
                                <a href="interceptors/HttpInnovationUtilsHeader.html" data-type="entity-link" >HttpInnovationUtilsHeader</a>
                            </li>
                            <li class="link">
                                <a href="interceptors/HttpSapApiHeader.html" data-type="entity-link" >HttpSapApiHeader</a>
                            </li>
                            <li class="link">
                                <a href="interceptors/HttpSoeApiHeader.html" data-type="entity-link" >HttpSoeApiHeader</a>
                            </li>
                            <li class="link">
                                <a href="interceptors/HttpTmsApiHeader.html" data-type="entity-link" >HttpTmsApiHeader</a>
                            </li>
                            <li class="link">
                                <a href="interceptors/LoadingInterceptor.html" data-type="entity-link" >LoadingInterceptor</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#guards-links"' :
                            'data-bs-target="#xs-guards-links"' }>
                            <span class="icon ion-ios-lock"></span>
                            <span>Guards</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="guards-links"' : 'id="xs-guards-links"' }>
                            <li class="link">
                                <a href="guards/AuthGuard.html" data-type="entity-link" >AuthGuard</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/AccordionInterface.html" data-type="entity-link" >AccordionInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/AggregateDTO.html" data-type="entity-link" >AggregateDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/AircraftDataDTO.html" data-type="entity-link" >AircraftDataDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BaseComponent.html" data-type="entity-link" >BaseComponent</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BorrowingListCartInterface.html" data-type="entity-link" >BorrowingListCartInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BorrowingListDTO.html" data-type="entity-link" >BorrowingListDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BorrowingListFeatureState.html" data-type="entity-link" >BorrowingListFeatureState</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BorrowingListInsertDTO.html" data-type="entity-link" >BorrowingListInsertDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BorrowingListItemCartDTO.html" data-type="entity-link" >BorrowingListItemCartDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BorrowingListItemDTO.html" data-type="entity-link" >BorrowingListItemDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BorrowingListRequestDTO.html" data-type="entity-link" >BorrowingListRequestDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BorrowingListServiceInterface.html" data-type="entity-link" >BorrowingListServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/BorrowingReportExportDTO.html" data-type="entity-link" >BorrowingReportExportDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CheckoutBorrowing.html" data-type="entity-link" >CheckoutBorrowing</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CheckoutBorrowing-1.html" data-type="entity-link" >CheckoutBorrowing</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ColumnTableType.html" data-type="entity-link" >ColumnTableType</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/CreateRouteGroupDTO.html" data-type="entity-link" >CreateRouteGroupDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DataTableType.html" data-type="entity-link" >DataTableType</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DinasDTO.html" data-type="entity-link" >DinasDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ElasticSearchHit.html" data-type="entity-link" >ElasticSearchHit</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ElasticSearchQueryDTO.html" data-type="entity-link" >ElasticSearchQueryDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ElasticSearchResultDTO.html" data-type="entity-link" >ElasticSearchResultDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/EnvironmentInterface.html" data-type="entity-link" >EnvironmentInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ExportDTO.html" data-type="entity-link" >ExportDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/FileDTO.html" data-type="entity-link" >FileDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/FileUploadDTO.html" data-type="entity-link" >FileUploadDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/HasuraObjectDTO.html" data-type="entity-link" >HasuraObjectDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/HasuraPostInsertDTO.html" data-type="entity-link" >HasuraPostInsertDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/HomeFeatureState.html" data-type="entity-link" >HomeFeatureState</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/HomeServiceInterface.html" data-type="entity-link" >HomeServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/HttpParamsInterface.html" data-type="entity-link" >HttpParamsInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/HttpResult.html" data-type="entity-link" >HttpResult</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IMTEToolDTO.html" data-type="entity-link" >IMTEToolDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/insertFileDTO.html" data-type="entity-link" >insertFileDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/InsertNewToolDTO.html" data-type="entity-link" >InsertNewToolDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/insertUpdateToolDataDTO.html" data-type="entity-link" >insertUpdateToolDataDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/JobcardDataDTO.html" data-type="entity-link" >JobcardDataDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/KeycloakResponseDTO.html" data-type="entity-link" >KeycloakResponseDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LastIDDTO.html" data-type="entity-link" >LastIDDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LateReturnDTO.html" data-type="entity-link" >LateReturnDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LocalStorageServiceInterface.html" data-type="entity-link" >LocalStorageServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LoggerServiceInterface.html" data-type="entity-link" >LoggerServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/MasterDataDTO.html" data-type="entity-link" >MasterDataDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/MasterDataFeatureState.html" data-type="entity-link" >MasterDataFeatureState</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/MasterDataManagementFeatureState.html" data-type="entity-link" >MasterDataManagementFeatureState</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/MasterDataManagementServiceInterface.html" data-type="entity-link" >MasterDataManagementServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/MasterDataServiceInterface.html" data-type="entity-link" >MasterDataServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ModalInterface.html" data-type="entity-link" >ModalInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ModalPropsInterface.html" data-type="entity-link" >ModalPropsInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/OptionTitleDTO.html" data-type="entity-link" >OptionTitleDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PaginationResultDTO.html" data-type="entity-link" >PaginationResultDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PersonalInformation.html" data-type="entity-link" >PersonalInformation</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/PersonalInformation-1.html" data-type="entity-link" >PersonalInformation</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/RequestDataDTO.html" data-type="entity-link" >RequestDataDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/RouteSidebar.html" data-type="entity-link" >RouteSidebar</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/RowActionDTO.html" data-type="entity-link" >RowActionDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/RowTableType.html" data-type="entity-link" >RowTableType</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SAPOrderDTO.html" data-type="entity-link" >SAPOrderDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SearchResultDTO.html" data-type="entity-link" >SearchResultDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SearchSelection.html" data-type="entity-link" >SearchSelection</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SearchToolDataDTO.html" data-type="entity-link" >SearchToolDataDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SelectionDTO.html" data-type="entity-link" >SelectionDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SelectionFormDTO.html" data-type="entity-link" >SelectionFormDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SelectionListInterface.html" data-type="entity-link" >SelectionListInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SidebarChildrenGroupMenu.html" data-type="entity-link" >SidebarChildrenGroupMenu</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SidebarChildrenGroupMenu-1.html" data-type="entity-link" >SidebarChildrenGroupMenu</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SidebarChildrenMenu.html" data-type="entity-link" >SidebarChildrenMenu</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SidebarChildrenMenu-1.html" data-type="entity-link" >SidebarChildrenMenu</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SidebarMenu.html" data-type="entity-link" >SidebarMenu</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/sortDTO.html" data-type="entity-link" >sortDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StatusDTO.html" data-type="entity-link" >StatusDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StatusDTO-1.html" data-type="entity-link" >StatusDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StatusFeatureState.html" data-type="entity-link" >StatusFeatureState</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StatusServiceInterface.html" data-type="entity-link" >StatusServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StepperInterface.html" data-type="entity-link" >StepperInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StoreDTO.html" data-type="entity-link" >StoreDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StoreDTO-1.html" data-type="entity-link" >StoreDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StoreFeatureState.html" data-type="entity-link" >StoreFeatureState</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StoreInsertDTO.html" data-type="entity-link" >StoreInsertDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/StoreServiceInterface.html" data-type="entity-link" >StoreServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TabInterface.html" data-type="entity-link" >TabInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TagInputDTO.html" data-type="entity-link" >TagInputDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolDataDTO.html" data-type="entity-link" >ToolDataDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolDataInsertDTO.html" data-type="entity-link" >ToolDataInsertDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolDataServiceInterface.html" data-type="entity-link" >ToolDataServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolEffectivityDTO.html" data-type="entity-link" >ToolEffectivityDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolEffectivityServiceInterface.html" data-type="entity-link" >ToolEffectivityServiceInterface</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolExportDTO.html" data-type="entity-link" >ToolExportDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolExportEffectivityDTO.html" data-type="entity-link" >ToolExportEffectivityDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolHangarDTO.html" data-type="entity-link" >ToolHangarDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolsDataFeatureState.html" data-type="entity-link" >ToolsDataFeatureState</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/ToolTransitDTO.html" data-type="entity-link" >ToolTransitDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TZEquipmentDTO.html" data-type="entity-link" >TZEquipmentDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/UnitDTO.html" data-type="entity-link" >UnitDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/UploadFileDTO.html" data-type="entity-link" >UploadFileDTO</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/UtilityDTO.html" data-type="entity-link" >UtilityDTO</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <a data-type="chapter-link" href="routes.html"><span class="icon ion-ios-git-branch"></span>Routes</a>
                        </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});