
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T

interface _GlobalComponents {
  ThemeComponent: typeof import("../../app/components/ThemeComponent.vue")['default']
  AboutHero: typeof import("../../app/components/about/AboutHero.vue")['default']
  AboutItemTitle: typeof import("../../app/components/about/AboutItemTitle.vue")['default']
  AboutContactCards: typeof import("../../app/components/about/ContactCards.vue")['default']
  AboutDonateCard: typeof import("../../app/components/about/DonateCard.vue")['default']
  AboutProfileContent: typeof import("../../app/components/about/ProfileContent.vue")['default']
  AboutSiteInfo: typeof import("../../app/components/about/SiteInfo.vue")['default']
  AdminAboutItemFields: typeof import("../../app/components/admin/AboutItemFields.vue")['default']
  AdminAboutSettingsFields: typeof import("../../app/components/admin/AboutSettingsFields.vue")['default']
  AdminAboutSupportFields: typeof import("../../app/components/admin/AboutSupportFields.vue")['default']
  AdminActionBar: typeof import("../../app/components/admin/ActionBar.vue")['default']
  AdminActiveSessions: typeof import("../../app/components/admin/ActiveSessions.vue")['default']
  AdminAlbumForm: typeof import("../../app/components/admin/AlbumForm.vue")['default']
  AdminAlbumPhotoManager: typeof import("../../app/components/admin/AlbumPhotoManager.vue")['default']
  AdminAuditLog: typeof import("../../app/components/admin/AuditLog.vue")['default']
  AdminBackLink: typeof import("../../app/components/admin/BackLink.vue")['default']
  AdminBatchBar: typeof import("../../app/components/admin/BatchBar.vue")['default']
  AdminCollectionActions: typeof import("../../app/components/admin/CollectionActions.vue")['default']
  AdminCollectionItem: typeof import("../../app/components/admin/CollectionItem.vue")['default']
  AdminCollectionPagination: typeof import("../../app/components/admin/CollectionPagination.vue")['default']
  AdminCommandPalette: typeof import("../../app/components/admin/CommandPalette.vue")['default']
  AdminCommandPaletteTrigger: typeof import("../../app/components/admin/CommandPaletteTrigger.vue")['default']
  AdminCommentContext: typeof import("../../app/components/admin/CommentContext.vue")['default']
  AdminCommentFilters: typeof import("../../app/components/admin/CommentFilters.vue")['default']
  AdminCommentItem: typeof import("../../app/components/admin/CommentItem.vue")['default']
  AdminCommentPolicy: typeof import("../../app/components/admin/CommentPolicy.vue")['default']
  AdminCommentReplyForm: typeof import("../../app/components/admin/CommentReplyForm.vue")['default']
  AdminContentRelations: typeof import("../../app/components/admin/ContentRelations.vue")['default']
  AdminEmptyState: typeof import("../../app/components/admin/EmptyState.vue")['default']
  AdminFilterBar: typeof import("../../app/components/admin/FilterBar.vue")['default']
  AdminFlashCommentItem: typeof import("../../app/components/admin/FlashCommentItem.vue")['default']
  AdminGalleryForm: typeof import("../../app/components/admin/GalleryForm.vue")['default']
  AdminGalleryFormImage: typeof import("../../app/components/admin/GalleryFormImage.vue")['default']
  AdminGalleryFormNotices: typeof import("../../app/components/admin/GalleryFormNotices.vue")['default']
  AdminGalleryRecoveryDetails: typeof import("../../app/components/admin/GalleryRecoveryDetails.vue")['default']
  AdminGuestbookFilters: typeof import("../../app/components/admin/GuestbookFilters.vue")['default']
  AdminGuestbookItem: typeof import("../../app/components/admin/GuestbookItem.vue")['default']
  AdminLinkApplicationItem: typeof import("../../app/components/admin/LinkApplicationItem.vue")['default']
  AdminLinkEditorForm: typeof import("../../app/components/admin/LinkEditorForm.vue")['default']
  AdminLinkRecoveryDetails: typeof import("../../app/components/admin/LinkRecoveryDetails.vue")['default']
  AdminListSkeleton: typeof import("../../app/components/admin/ListSkeleton.vue")['default']
  AdminMaintenanceDiagnostics: typeof import("../../app/components/admin/MaintenanceDiagnostics.vue")['default']
  AdminMaintenanceExport: typeof import("../../app/components/admin/MaintenanceExport.vue")['default']
  AdminMaintenanceFullBackup: typeof import("../../app/components/admin/MaintenanceFullBackup.vue")['default']
  AdminMaintenanceImportForm: typeof import("../../app/components/admin/MaintenanceImportForm.vue")['default']
  AdminMaintenanceImportJob: typeof import("../../app/components/admin/MaintenanceImportJob.vue")['default']
  AdminMaintenanceImportPlan: typeof import("../../app/components/admin/MaintenanceImportPlan.vue")['default']
  AdminMaintenanceImportResult: typeof import("../../app/components/admin/MaintenanceImportResult.vue")['default']
  AdminMaintenanceRecentImports: typeof import("../../app/components/admin/MaintenanceRecentImports.vue")['default']
  AdminMediaLibrary: typeof import("../../app/components/admin/MediaLibrary.vue")['default']
  AdminMediaLibraryBatchBar: typeof import("../../app/components/admin/MediaLibraryBatchBar.vue")['default']
  AdminMediaLibraryCard: typeof import("../../app/components/admin/MediaLibraryCard.vue")['default']
  AdminMediaLibraryFilters: typeof import("../../app/components/admin/MediaLibraryFilters.vue")['default']
  AdminMediaLibraryReferences: typeof import("../../app/components/admin/MediaLibraryReferences.vue")['default']
  AdminMediaLibraryResults: typeof import("../../app/components/admin/MediaLibraryResults.vue")['default']
  AdminMediaLibraryUpload: typeof import("../../app/components/admin/MediaLibraryUpload.vue")['default']
  AdminMediaPicker: typeof import("../../app/components/admin/MediaPicker.vue")['default']
  AdminMediaWorkspace: typeof import("../../app/components/admin/MediaWorkspace.vue")['default']
  AdminModerationItem: typeof import("../../app/components/admin/ModerationItem.vue")['default']
  AdminModerationPagination: typeof import("../../app/components/admin/ModerationPagination.vue")['default']
  AdminMomentCommentItem: typeof import("../../app/components/admin/MomentCommentItem.vue")['default']
  AdminMomentForm: typeof import("../../app/components/admin/MomentForm.vue")['default']
  AdminMomentFormImages: typeof import("../../app/components/admin/MomentFormImages.vue")['default']
  AdminMomentFormLinkFields: typeof import("../../app/components/admin/MomentFormLinkFields.vue")['default']
  AdminMomentFormNotices: typeof import("../../app/components/admin/MomentFormNotices.vue")['default']
  AdminMomentListFilters: typeof import("../../app/components/admin/MomentListFilters.vue")['default']
  AdminMomentListItem: typeof import("../../app/components/admin/MomentListItem.vue")['default']
  AdminMoreMenu: typeof import("../../app/components/admin/MoreMenu.vue")['default']
  AdminNavigation: typeof import("../../app/components/admin/Navigation.vue")['default']
  AdminNotificationDetail: typeof import("../../app/components/admin/NotificationDetail.vue")['default']
  AdminNotificationItem: typeof import("../../app/components/admin/NotificationItem.vue")['default']
  AdminNotificationToolbar: typeof import("../../app/components/admin/NotificationToolbar.vue")['default']
  AdminOperationTask: typeof import("../../app/components/admin/OperationTask.vue")['default']
  AdminOperationsSummary: typeof import("../../app/components/admin/OperationsSummary.vue")['default']
  AdminOverviewDrafts: typeof import("../../app/components/admin/OverviewDrafts.vue")['default']
  AdminOverviewMetrics: typeof import("../../app/components/admin/OverviewMetrics.vue")['default']
  AdminOverviewRecent: typeof import("../../app/components/admin/OverviewRecent.vue")['default']
  AdminOverviewTasks: typeof import("../../app/components/admin/OverviewTasks.vue")['default']
  AdminPageHeader: typeof import("../../app/components/admin/PageHeader.vue")['default']
  AdminPostBatch: typeof import("../../app/components/admin/PostBatch.vue")['default']
  AdminPostBatchHistory: typeof import("../../app/components/admin/PostBatchHistory.vue")['default']
  AdminPostConflict: typeof import("../../app/components/admin/PostConflict.vue")['default']
  AdminPostEditor: typeof import("../../app/components/admin/PostEditor.vue")['default']
  AdminPostEditorCover: typeof import("../../app/components/admin/PostEditorCover.vue")['default']
  AdminPostEditorReading: typeof import("../../app/components/admin/PostEditorReading.vue")['default']
  AdminPostEditorSeo: typeof import("../../app/components/admin/PostEditorSeo.vue")['default']
  AdminPostHistory: typeof import("../../app/components/admin/PostHistory.vue")['default']
  AdminPostListBatchBar: typeof import("../../app/components/admin/PostListBatchBar.vue")['default']
  AdminPostListFilters: typeof import("../../app/components/admin/PostListFilters.vue")['default']
  AdminPostListPagination: typeof import("../../app/components/admin/PostListPagination.vue")['default']
  AdminPostListTable: typeof import("../../app/components/admin/PostListTable.vue")['default']
  AdminPostOutline: typeof import("../../app/components/admin/PostOutline.vue")['default']
  AdminPostPreviewLink: typeof import("../../app/components/admin/PostPreviewLink.vue")['default']
  AdminPostPublishDialog: typeof import("../../app/components/admin/PostPublishDialog.vue")['default']
  AdminPostWorkspace: typeof import("../../app/components/admin/PostWorkspace.vue")['default']
  AdminPresenceSettings: typeof import("../../app/components/admin/PresenceSettings.vue")['default']
  AdminProjectForm: typeof import("../../app/components/admin/ProjectForm.vue")['default']
  AdminProjectFormCover: typeof import("../../app/components/admin/ProjectFormCover.vue")['default']
  AdminProjectFormLinks: typeof import("../../app/components/admin/ProjectFormLinks.vue")['default']
  AdminProjectFormNotices: typeof import("../../app/components/admin/ProjectFormNotices.vue")['default']
  AdminProjectFormTags: typeof import("../../app/components/admin/ProjectFormTags.vue")['default']
  AdminProjectRecoveryDetails: typeof import("../../app/components/admin/ProjectRecoveryDetails.vue")['default']
  AdminReleaseBadge: typeof import("../../app/components/admin/ReleaseBadge.vue")['default']
  AdminReleaseList: typeof import("../../app/components/admin/ReleaseList.vue")['default']
  AdminShellSidebar: typeof import("../../app/components/admin/ShellSidebar.vue")['default']
  AdminShellTabBar: typeof import("../../app/components/admin/ShellTabBar.vue")['default']
  AdminSiteHistory: typeof import("../../app/components/admin/SiteHistory.vue")['default']
  AdminSiteNavFooterInfo: typeof import("../../app/components/admin/SiteNavFooterInfo.vue")['default']
  AdminSiteNavFooterLinks: typeof import("../../app/components/admin/SiteNavFooterLinks.vue")['default']
  AdminSiteNavNavigationList: typeof import("../../app/components/admin/SiteNavNavigationList.vue")['default']
  AdminSiteNavQuotes: typeof import("../../app/components/admin/SiteNavQuotes.vue")['default']
  AdminSiteNavRowActions: typeof import("../../app/components/admin/SiteNavRowActions.vue")['default']
  AdminSiteNavigationFields: typeof import("../../app/components/admin/SiteNavigationFields.vue")['default']
  AdminSiteProfileFields: typeof import("../../app/components/admin/SiteProfileFields.vue")['default']
  AdminSiteSeoFields: typeof import("../../app/components/admin/SiteSeoFields.vue")['default']
  AdminSiteSettingsPreview: typeof import("../../app/components/admin/SiteSettingsPreview.vue")['default']
  AdminSiteSocialFields: typeof import("../../app/components/admin/SiteSocialFields.vue")['default']
  AdminStatusBadge: typeof import("../../app/components/admin/StatusBadge.vue")['default']
  AdminTaxonomyEditor: typeof import("../../app/components/admin/TaxonomyEditor.vue")['default']
  AdminTaxonomyGroup: typeof import("../../app/components/admin/TaxonomyGroup.vue")['default']
  AdminTaxonomyRow: typeof import("../../app/components/admin/TaxonomyRow.vue")['default']
  AdminTrafficMap: typeof import("../../app/components/admin/TrafficMap.client.vue")['default']
  AdminTrafficRanking: typeof import("../../app/components/admin/TrafficRanking.vue")['default']
  AdminTrafficRecentVisits: typeof import("../../app/components/admin/TrafficRecentVisits.vue")['default']
  AdminTrendBars: typeof import("../../app/components/admin/TrendBars.vue")['default']
  AlbumCard: typeof import("../../app/components/album/AlbumCard.vue")['default']
  AlbumGrid: typeof import("../../app/components/album/AlbumGrid.vue")['default']
  AlbumLightBox: typeof import("../../app/components/album/AlbumLightBox.vue")['default']
  AlbumPhotoGrid: typeof import("../../app/components/album/AlbumPhotoGrid.vue")['default']
  ArticleArchiveItem: typeof import("../../app/components/article/ArchiveItem.vue")['default']
  ArticleArchiveStats: typeof import("../../app/components/article/ArchiveStats.vue")['default']
  ArticleArchiveTimeline: typeof import("../../app/components/article/ArchiveTimeline.vue")['default']
  ArticleContent: typeof import("../../app/components/article/ArticleContent.vue")['default']
  ArticleNav: typeof import("../../app/components/article/ArticleNav.vue")['default']
  ArticleReaders: typeof import("../../app/components/article/ArticleReaders.vue")['default']
  ArticleStatsBar: typeof import("../../app/components/article/ArticleStatsBar.vue")['default']
  ArticleCodeCopyButton: typeof import("../../app/components/article/CodeCopyButton.vue")['default']
  ArticleCommentBubble: typeof import("../../app/components/article/CommentBubble.vue")['default']
  ArticleCommentSection: typeof import("../../app/components/article/CommentSection.vue")['default']
  ArticleHeadingAnchorButton: typeof import("../../app/components/article/HeadingAnchorButton.vue")['default']
  ArticleImageLightbox: typeof import("../../app/components/article/ImageLightbox.vue")['default']
  ArticleMarkdown: typeof import("../../app/components/article/Markdown.vue")['default']
  ArticleReadingResume: typeof import("../../app/components/article/ReadingResume.vue")['default']
  ArticleRelatedPosts: typeof import("../../app/components/article/RelatedPosts.vue")['default']
  ArticleStickyHeader: typeof import("../../app/components/article/StickyHeader.vue")['default']
  ArticleTableOfContents: typeof import("../../app/components/article/TableOfContents.vue")['default']
  AuthForgotForm: typeof import("../../app/components/auth/AuthForgotForm.vue")['default']
  AuthLoginForm: typeof import("../../app/components/auth/AuthLoginForm.vue")['default']
  AuthModal: typeof import("../../app/components/auth/AuthModal.vue")['default']
  AuthPanel: typeof import("../../app/components/auth/AuthPanel.vue")['default']
  AuthRegisterForm: typeof import("../../app/components/auth/AuthRegisterForm.vue")['default']
  BlogAppearanceEntry: typeof import("../../app/components/blog/AppearanceEntry.vue")['default']
  BlogPostCard: typeof import("../../app/components/blog/PostCard.vue")['default']
  BlogPostCardList: typeof import("../../app/components/blog/PostCardList.vue")['default']
  BlogPostCardMeta: typeof import("../../app/components/blog/PostCardMeta.vue")['default']
  BlogPostDisplayModeToggle: typeof import("../../app/components/blog/PostDisplayModeToggle.vue")['default']
  BlogPostPaginationBar: typeof import("../../app/components/blog/PostPaginationBar.vue")['default']
  BlogPostTabs: typeof import("../../app/components/blog/PostTabs.vue")['default']
  BlogPostTaxonomyPage: typeof import("../../app/components/blog/PostTaxonomyPage.vue")['default']
  BlogRecentPosts: typeof import("../../app/components/blog/RecentPosts.vue")['default']
  BlogRssSubscribeLinks: typeof import("../../app/components/blog/RssSubscribeLinks.vue")['default']
  BlogRssSubscribeModal: typeof import("../../app/components/blog/RssSubscribeModal.vue")['default']
  BlogSetupWatermark: typeof import("../../app/components/blog/SetupWatermark.vue")['default']
  BlogSubscribeCard: typeof import("../../app/components/blog/SubscribeCard.vue")['default']
  BlogThemeSwitcher: typeof import("../../app/components/blog/ThemeSwitcher.vue")['default']
  CommonAppLoadingScreen: typeof import("../../app/components/common/AppLoadingScreen.vue")['default']
  CommonAppLoadingTopBar: typeof import("../../app/components/common/AppLoadingTopBar.vue")['default']
  CommonAppearanceDrawer: typeof import("../../app/components/common/AppearanceDrawer.vue")['default']
  CommonBaseCard: typeof import("../../app/components/common/BaseCard.vue")['default']
  CommonCodeBlock: typeof import("../../app/components/common/CodeBlock.vue")['default']
  CommonContentImage: typeof import("../../app/components/common/ContentImage.vue")['default']
  CommonContextDrawer: typeof import("../../app/components/common/ContextDrawer.vue")['default']
  CommonCustomScrollbar: typeof import("../../app/components/common/CustomScrollbar.vue")['default']
  CommonDatePicker: typeof import("../../app/components/common/DatePicker.vue")['default']
  CommonDatePickerPanel: typeof import("../../app/components/common/DatePickerPanel.vue")['default']
  CommonGuestIdentityForm: typeof import("../../app/components/common/GuestIdentityForm.vue")['default']
  CommonGuestIdentityModal: typeof import("../../app/components/common/GuestIdentityModal.vue")['default']
  CommonImageFailure: typeof import("../../app/components/common/ImageFailure.vue")['default']
  CommonImageFrame: typeof import("../../app/components/common/ImageFrame.vue")['default']
  CommonKeyboardShortcutsHelp: typeof import("../../app/components/common/KeyboardShortcutsHelp.vue")['default']
  CommonLiveOnlineBadge: typeof import("../../app/components/common/LiveOnlineBadge.vue")['default']
  CommonMarkdownImages: typeof import("../../app/components/common/MarkdownImages.vue")['default']
  CommonPageFrame: typeof import("../../app/components/common/PageFrame.vue")['default']
  CommonPageHeader: typeof import("../../app/components/common/PageHeader.vue")['default']
  CommonReadingProgress: typeof import("../../app/components/common/ReadingProgress.vue")['default']
  CommonRelatedContent: typeof import("../../app/components/common/RelatedContent.vue")['default']
  CommonRequestFeedback: typeof import("../../app/components/common/RequestFeedback.vue")['default']
  CommonSearchBox: typeof import("../../app/components/common/SearchBox.vue")['default']
  CommonSearchHighlight: typeof import("../../app/components/common/SearchHighlight.vue")['default']
  CommonSearchModal: typeof import("../../app/components/common/SearchModal.vue")['default']
  CommonShareButtons: typeof import("../../app/components/common/ShareButtons.vue")['default']
  CommonSiteAnnouncement: typeof import("../../app/components/common/SiteAnnouncement.vue")['default']
  CommonStateBlock: typeof import("../../app/components/common/StateBlock.vue")['default']
  CommonSubmissionTrap: typeof import("../../app/components/common/SubmissionTrap.vue")['default']
  CommonThemeLoadError: typeof import("../../app/components/common/ThemeLoadError.vue")['default']
  CommonThemeSidebarPortal: typeof import("../../app/components/common/ThemeSidebarPortal.vue")['default']
  CommonToastContainer: typeof import("../../app/components/common/ToastContainer.vue")['default']
  CommonTooltip: typeof import("../../app/components/common/Tooltip.vue")['default']
  CommonAppearanceAnimationSection: typeof import("../../app/components/common/appearance/AppearanceAnimationSection.vue")['default']
  CommonAppearanceColorModeSection: typeof import("../../app/components/common/appearance/AppearanceColorModeSection.vue")['default']
  CommonAppearanceThemeSection: typeof import("../../app/components/common/appearance/AppearanceThemeSection.vue")['default']
  CommonScrollbarBackToTop: typeof import("../../app/components/common/scrollbar/ScrollbarBackToTop.vue")['default']
  CommonScrollbarTrack: typeof import("../../app/components/common/scrollbar/ScrollbarTrack.vue")['default']
  CommonSearchModalGroup: typeof import("../../app/components/common/search/SearchModalGroup.vue")['default']
  CommonSearchModalHint: typeof import("../../app/components/common/search/SearchModalHint.vue")['default']
  DevDebugPanel: typeof import("../../app/components/dev/DevDebugPanel.vue")['default']
  DevPreviewBadge: typeof import("../../app/components/dev/DevPreviewBadge.vue")['default']
  DevDebugAuthSection: typeof import("../../app/components/dev/debug/DevDebugAuthSection.vue")['default']
  DevDebugEnvSection: typeof import("../../app/components/dev/debug/DevDebugEnvSection.vue")['default']
  DevDebugFab: typeof import("../../app/components/dev/debug/DevDebugFab.vue")['default']
  DevDebugHeader: typeof import("../../app/components/dev/debug/DevDebugHeader.vue")['default']
  DevDebugPreviewSection: typeof import("../../app/components/dev/debug/DevDebugPreviewSection.vue")['default']
  DevDebugRouteSection: typeof import("../../app/components/dev/debug/DevDebugRouteSection.vue")['default']
  DevDebugViewportSection: typeof import("../../app/components/dev/debug/DevDebugViewportSection.vue")['default']
  FlashAISearchModal: typeof import("../../app/components/flash/FlashAISearchModal.vue")['default']
  FlashDetailNav: typeof import("../../app/components/flash/FlashDetailNav.vue")['default']
  FlashEditor: typeof import("../../app/components/flash/FlashEditor.vue")['default']
  FlashEditorHeader: typeof import("../../app/components/flash/FlashEditorHeader.vue")['default']
  FlashEditorImages: typeof import("../../app/components/flash/FlashEditorImages.vue")['default']
  FlashEditorToolbar: typeof import("../../app/components/flash/FlashEditorToolbar.vue")['default']
  FlashImageGrid: typeof import("../../app/components/flash/FlashImageGrid.vue")['default']
  FlashImageLightBox: typeof import("../../app/components/flash/FlashImageLightBox.vue")['default']
  FlashNoteCard: typeof import("../../app/components/flash/FlashNoteCard.vue")['default']
  FlashNoteCardComments: typeof import("../../app/components/flash/FlashNoteCardComments.vue")['default']
  FlashNoteCardFooter: typeof import("../../app/components/flash/FlashNoteCardFooter.vue")['default']
  FlashNoteList: typeof import("../../app/components/flash/FlashNoteList.vue")['default']
  FlashPageFilters: typeof import("../../app/components/flash/FlashPageFilters.vue")['default']
  FlashPageHeader: typeof import("../../app/components/flash/FlashPageHeader.vue")['default']
  FlashPageSidebar: typeof import("../../app/components/flash/FlashPageSidebar.vue")['default']
  GalleryFilter: typeof import("../../app/components/gallery/GalleryFilter.vue")['default']
  GalleryGrid: typeof import("../../app/components/gallery/GalleryGrid.vue")['default']
  GalleryItem: typeof import("../../app/components/gallery/GalleryItem.vue")['default']
  GalleryStats: typeof import("../../app/components/gallery/GalleryStats.vue")['default']
  GalleryGearCard: typeof import("../../app/components/gallery/GearCard.vue")['default']
  GalleryLightBox: typeof import("../../app/components/gallery/LightBox.vue")['default']
  GuestbookActiveMembers: typeof import("../../app/components/guestbook/ActiveMembers.vue")['default']
  GuestbookChatRules: typeof import("../../app/components/guestbook/ChatRules.vue")['default']
  GuestbookChatStats: typeof import("../../app/components/guestbook/ChatStats.vue")['default']
  GuestbookEmptyState: typeof import("../../app/components/guestbook/EmptyState.vue")['default']
  GuestbookComposer: typeof import("../../app/components/guestbook/GuestbookComposer.vue")['default']
  GuestbookFeedFeedback: typeof import("../../app/components/guestbook/GuestbookFeedFeedback.vue")['default']
  GuestbookHeader: typeof import("../../app/components/guestbook/GuestbookHeader.vue")['default']
  GuestbookHistoryLoader: typeof import("../../app/components/guestbook/GuestbookHistoryLoader.vue")['default']
  GuestbookNavPills: typeof import("../../app/components/guestbook/GuestbookNavPills.vue")['default']
  GuestbookOverlays: typeof import("../../app/components/guestbook/GuestbookOverlays.vue")['default']
  GuestbookMessageBubble: typeof import("../../app/components/guestbook/MessageBubble.vue")['default']
  GuestbookMessageBubbleActions: typeof import("../../app/components/guestbook/MessageBubbleActions.vue")['default']
  GuestbookMessageBubbleAvatar: typeof import("../../app/components/guestbook/MessageBubbleAvatar.vue")['default']
  GuestbookMessageBubbleExtras: typeof import("../../app/components/guestbook/MessageBubbleExtras.vue")['default']
  GuestbookMessageBubbleMeta: typeof import("../../app/components/guestbook/MessageBubbleMeta.vue")['default']
  GuestbookMessageBubbleReply: typeof import("../../app/components/guestbook/MessageBubbleReply.vue")['default']
  GuestbookMessageInput: typeof import("../../app/components/guestbook/MessageInput.vue")['default']
  GuestbookMessageInputFooter: typeof import("../../app/components/guestbook/MessageInputFooter.vue")['default']
  GuestbookMessageInputReplyBar: typeof import("../../app/components/guestbook/MessageInputReplyBar.vue")['default']
  GuestbookMessageList: typeof import("../../app/components/guestbook/MessageList.vue")['default']
  GuestbookMessageSkeleton: typeof import("../../app/components/guestbook/MessageSkeleton.vue")['default']
  GuestbookOverview: typeof import("../../app/components/guestbook/Overview.vue")['default']
  GuestbookPinnedMessage: typeof import("../../app/components/guestbook/PinnedMessage.vue")['default']
  LayoutLocaleSwitch: typeof import("../../app/components/layout/LocaleSwitch.vue")['default']
  LayoutMobileNav: typeof import("../../app/components/layout/MobileNav.vue")['default']
  LayoutSkipLinks: typeof import("../../app/components/layout/SkipLinks.vue")['default']
  LayoutStatusFooter: typeof import("../../app/components/layout/StatusFooter.vue")['default']
  LinkApplicationForm: typeof import("../../app/components/link/LinkApplicationForm.vue")['default']
  LinkCard: typeof import("../../app/components/link/LinkCard.vue")['default']
  LinkForm: typeof import("../../app/components/link/LinkForm.vue")['default']
  LinkGrid: typeof import("../../app/components/link/LinkGrid.vue")['default']
  LinkPagination: typeof import("../../app/components/link/LinkPagination.vue")['default']
  LinkRules: typeof import("../../app/components/link/LinkRules.vue")['default']
  LinkSidebarContent: typeof import("../../app/components/link/LinkSidebarContent.vue")['default']
  LinkStats: typeof import("../../app/components/link/LinkStats.vue")['default']
  LinkToolbar: typeof import("../../app/components/link/LinkToolbar.vue")['default']
  LinkSiteInfoCard: typeof import("../../app/components/link/SiteInfoCard.vue")['default']
  MomentInfoDrawer: typeof import("../../app/components/moment/InfoDrawer.vue")['default']
  MomentInteractionDialogs: typeof import("../../app/components/moment/InteractionDialogs.vue")['default']
  MomentArticleCard: typeof import("../../app/components/moment/MomentArticleCard.vue")['default']
  MomentCard: typeof import("../../app/components/moment/MomentCard.vue")['default']
  MomentCardFooter: typeof import("../../app/components/moment/MomentCardFooter.vue")['default']
  MomentCardImages: typeof import("../../app/components/moment/MomentCardImages.vue")['default']
  MomentCommentReplyBar: typeof import("../../app/components/moment/MomentCommentReplyBar.vue")['default']
  MomentCommentSection: typeof import("../../app/components/moment/MomentCommentSection.vue")['default']
  MomentDetailNav: typeof import("../../app/components/moment/MomentDetailNav.vue")['default']
  MomentFilterSummary: typeof import("../../app/components/moment/MomentFilterSummary.vue")['default']
  MomentLightBox: typeof import("../../app/components/moment/MomentLightBox.vue")['default']
  MomentLinkCard: typeof import("../../app/components/moment/MomentLinkCard.vue")['default']
  MomentList: typeof import("../../app/components/moment/MomentList.vue")['default']
  MomentReactions: typeof import("../../app/components/moment/MomentReactions.vue")['default']
  MomentUserPopover: typeof import("../../app/components/moment/MomentUserPopover.vue")['default']
  ProjectCard: typeof import("../../app/components/project/ProjectCard.vue")['default']
  ProjectFocusSection: typeof import("../../app/components/project/ProjectFocusSection.vue")['default']
  ProjectGrid: typeof import("../../app/components/project/ProjectGrid.vue")['default']
  ProjectSidebarContent: typeof import("../../app/components/project/ProjectSidebarContent.vue")['default']
  ProjectStats: typeof import("../../app/components/project/ProjectStats.vue")['default']
  ProjectTechStackCard: typeof import("../../app/components/project/TechStackCard.vue")['default']
  PromptCard: typeof import("../../app/components/prompt/Card.vue")['default']
  PromptDetail: typeof import("../../app/components/prompt/Detail.vue")['default']
  PromptDetailBody: typeof import("../../app/components/prompt/DetailBody.vue")['default']
  PromptDetailToolbar: typeof import("../../app/components/prompt/DetailToolbar.vue")['default']
  PromptEditor: typeof import("../../app/components/prompt/Editor.vue")['default']
  PromptEditorComparison: typeof import("../../app/components/prompt/EditorComparison.vue")['default']
  PromptEditorFields: typeof import("../../app/components/prompt/EditorFields.vue")['default']
  PromptEditorFooter: typeof import("../../app/components/prompt/EditorFooter.vue")['default']
  PromptEditorVisual: typeof import("../../app/components/prompt/EditorVisual.vue")['default']
  PromptGrid: typeof import("../../app/components/prompt/Grid.vue")['default']
  PromptAuthBanner: typeof import("../../app/components/prompt/PromptAuthBanner.vue")['default']
  PromptFeedState: typeof import("../../app/components/prompt/PromptFeedState.vue")['default']
  PromptIntro: typeof import("../../app/components/prompt/PromptIntro.vue")['default']
  PromptPagination: typeof import("../../app/components/prompt/PromptPagination.vue")['default']
  PromptToolbar: typeof import("../../app/components/prompt/PromptToolbar.vue")['default']
  SearchPagePagination: typeof import("../../app/components/search/PagePagination.vue")['default']
  SearchPageResultGroup: typeof import("../../app/components/search/PageResultGroup.vue")['default']
  SearchPageResultItem: typeof import("../../app/components/search/PageResultItem.vue")['default']
  SetupAccountStep: typeof import("../../app/components/setup/SetupAccountStep.vue")['default']
  SetupAvatarPicker: typeof import("../../app/components/setup/SetupAvatarPicker.vue")['default']
  SetupProfileStep: typeof import("../../app/components/setup/SetupProfileStep.vue")['default']
  SetupStatusPanel: typeof import("../../app/components/setup/SetupStatusPanel.vue")['default']
  SetupWizardActions: typeof import("../../app/components/setup/SetupWizardActions.vue")['default']
  SidebarCategoryCard: typeof import("../../app/components/sidebar/CategoryCard.vue")['default']
  SidebarFlashCalendarCard: typeof import("../../app/components/sidebar/FlashCalendarCard.vue")['default']
  SidebarFlashTimeCapsuleCard: typeof import("../../app/components/sidebar/FlashTimeCapsuleCard.vue")['default']
  SidebarHeatmapGrid: typeof import("../../app/components/sidebar/HeatmapGrid.vue")['default']
  SidebarMomentAuthorCard: typeof import("../../app/components/sidebar/MomentAuthorCard.vue")['default']
  SidebarMomentCalendarCard: typeof import("../../app/components/sidebar/MomentCalendarCard.vue")['default']
  SidebarMomentInteractionCard: typeof import("../../app/components/sidebar/MomentInteractionCard.vue")['default']
  SidebarMomentLocationCard: typeof import("../../app/components/sidebar/MomentLocationCard.vue")['default']
  SidebarMomentPhotoWallCard: typeof import("../../app/components/sidebar/MomentPhotoWallCard.vue")['default']
  SidebarMomentTimeCapsuleCard: typeof import("../../app/components/sidebar/MomentTimeCapsuleCard.vue")['default']
  SidebarMomentTopicCard: typeof import("../../app/components/sidebar/MomentTopicCard.vue")['default']
  SidebarPostFilters: typeof import("../../app/components/sidebar/PostFilters.vue")['default']
  SidebarReadingHistoryCard: typeof import("../../app/components/sidebar/ReadingHistoryCard.vue")['default']
  SidebarRightSidebar: typeof import("../../app/components/sidebar/RightSidebar.vue")['default']
  SidebarSiteStatsCard: typeof import("../../app/components/sidebar/SiteStatsCard.vue")['default']
  SidebarTagCloudCard: typeof import("../../app/components/sidebar/TagCloudCard.vue")['default']
  SubscriptionAdminSettings: typeof import("../../app/components/subscription/AdminSettings.vue")['default']
  SubscriptionAnnual: typeof import("../../app/components/subscription/Annual.vue")['default']
  SubscriptionCard: typeof import("../../app/components/subscription/Card.vue")['default']
  SubscriptionCardDetailDialog: typeof import("../../app/components/subscription/CardDetailDialog.vue")['default']
  SubscriptionChart: typeof import("../../app/components/subscription/Chart.client.vue")['default']
  SubscriptionEditor: typeof import("../../app/components/subscription/Editor.vue")['default']
  SubscriptionFields: typeof import("../../app/components/subscription/Fields.vue")['default']
  SubscriptionFilters: typeof import("../../app/components/subscription/Filters.vue")['default']
  SubscriptionForecast: typeof import("../../app/components/subscription/Forecast.vue")['default']
  SubscriptionHistory: typeof import("../../app/components/subscription/History.vue")['default']
  SubscriptionPausedPeriodsField: typeof import("../../app/components/subscription/PausedPeriodsField.vue")['default']
  SubscriptionRecovery: typeof import("../../app/components/subscription/Recovery.vue")['default']
  SubscriptionStats: typeof import("../../app/components/subscription/Stats.vue")['default']
  SubscriptionFooter: typeof import("../../app/components/subscription/SubscriptionFooter.vue")['default']
  SubscriptionLocalPanel: typeof import("../../app/components/subscription/SubscriptionLocalPanel.vue")['default']
  SubscriptionSourceNav: typeof import("../../app/components/subscription/SubscriptionSourceNav.vue")['default']
  SubscriptionToolbar: typeof import("../../app/components/subscription/SubscriptionToolbar.vue")['default']
  TabAddBookmarkDialog: typeof import("../../app/components/tab/TabAddBookmarkDialog.vue")['default']
  TabAddCategoryDialog: typeof import("../../app/components/tab/TabAddCategoryDialog.vue")['default']
  TabBookmarkGrid: typeof import("../../app/components/tab/TabBookmarkGrid.vue")['default']
  TabBookmarkItem: typeof import("../../app/components/tab/TabBookmarkItem.vue")['default']
  TabCommandPalette: typeof import("../../app/components/tab/TabCommandPalette.vue")['default']
  TabCommandPaletteItem: typeof import("../../app/components/tab/TabCommandPaletteItem.vue")['default']
  TabCompactTools: typeof import("../../app/components/tab/TabCompactTools.vue")['default']
  TabContextMenu: typeof import("../../app/components/tab/TabContextMenu.vue")['default']
  TabGreetingHeader: typeof import("../../app/components/tab/TabGreetingHeader.vue")['default']
  TabGuestNotice: typeof import("../../app/components/tab/TabGuestNotice.vue")['default']
  TabIconPicker: typeof import("../../app/components/tab/TabIconPicker.vue")['default']
  TabIconPickerUpload: typeof import("../../app/components/tab/TabIconPickerUpload.vue")['default']
  TabImportDialog: typeof import("../../app/components/tab/TabImportDialog.vue")['default']
  TabImportModeOptions: typeof import("../../app/components/tab/TabImportModeOptions.vue")['default']
  TabSearchBar: typeof import("../../app/components/tab/TabSearchBar.vue")['default']
  TabSettingsDrawer: typeof import("../../app/components/tab/TabSettingsDrawer.vue")['default']
  TabSidebarAddCategory: typeof import("../../app/components/tab/TabSidebarAddCategory.vue")['default']
  TabSidebarBottom: typeof import("../../app/components/tab/TabSidebarBottom.vue")['default']
  TabSidebarFloating: typeof import("../../app/components/tab/TabSidebarFloating.vue")['default']
  TabWallpaperLayer: typeof import("../../app/components/tab/TabWallpaperLayer.vue")['default']
  TabSettingsAbout: typeof import("../../app/components/tab/settings/TabSettingsAbout.vue")['default']
  TabSettingsData: typeof import("../../app/components/tab/settings/TabSettingsData.vue")['default']
  TabSettingsIcon: typeof import("../../app/components/tab/settings/TabSettingsIcon.vue")['default']
  TabSettingsLayout: typeof import("../../app/components/tab/settings/TabSettingsLayout.vue")['default']
  TabSettingsProfile: typeof import("../../app/components/tab/settings/TabSettingsProfile.vue")['default']
  TabSettingsSearch: typeof import("../../app/components/tab/settings/TabSettingsSearch.vue")['default']
  TabSettingsSidebar: typeof import("../../app/components/tab/settings/TabSettingsSidebar.vue")['default']
  TabSettingsTheme: typeof import("../../app/components/tab/settings/TabSettingsTheme.vue")['default']
  TabSettingsTime: typeof import("../../app/components/tab/settings/TabSettingsTime.vue")['default']
  ThemeDefaultPostCard: typeof import("../../app/components/theme/DefaultPostCard.vue")['default']
  ThemeDefaultStatusFooter: typeof import("../../app/components/theme/DefaultStatusFooter.vue")['default']
  /**
   * Displays the welcome screen used by new Nuxt projects.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
   */
  NuxtWelcome: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/welcome.vue")['default']
  /**
   * Renders the selected layout around pages or error content.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
   */
  NuxtLayout: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  /**
   * Catches client-side errors from its default slot and renders an error slot.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
   */
  NuxtErrorBoundary: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  /**
   * Renders its default slot only on the client, with an optional server fallback.
   *
   * @see https://nuxt.com/docs/4.x/api/components/client-only
   */
  ClientOnly: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/client-only")['default']
  /**
   * Renders its content only during development.
   *
   * @see https://nuxt.com/docs/4.x/api/components/dev-only
   */
  DevOnly: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/server-placeholder")['default']
  /**
   * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
   */
  NuxtLink: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-link")['default']
  /**
   * Displays a progress bar during page navigation.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
   */
  NuxtLoadingIndicator: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  /**
   * Formats dates and times consistently across server and client using the user's locale.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
   */
  NuxtTime: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  /**
   * Announces route changes to assistive technologies using the current page title.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
   */
  NuxtRouteAnnouncer: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  /**
   * Announces dynamic content changes to assistive technologies.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
   */
  NuxtAnnouncer: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']
  NuxtImg: typeof import("../../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']
  NuxtPicture: typeof import("../../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']
  ColorScheme: typeof import("../../../../../node_modules/.pnpm/@nuxtjs+color-mode@4.0.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7__qejtbzx7zqov2smapontjh557a/node_modules/@nuxtjs/color-mode/dist/runtime/component.vue")['default']
  Icon: typeof import("../../../../../node_modules/.pnpm/@nuxt+icon@2.5.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7_unplugin_vu4moeqgoygwl2m3zwgm6j6ydq/node_modules/@nuxt/icon/dist/runtime/components/index")['default']
  NuxtLinkLocale: typeof import("../../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']
  SwitchLocalePathLink: typeof import("../../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']
  /**
   * Renders the current page from the `pages/` directory.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
   */
  NuxtPage: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Body']
  /**
   * Renders a non-interactive server component without shipping client-side JavaScript.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
   */
  NuxtIsland: typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-island")['default']
  LazyThemeComponent: LazyComponent<typeof import("../../app/components/ThemeComponent.vue")['default']>
  LazyAboutHero: LazyComponent<typeof import("../../app/components/about/AboutHero.vue")['default']>
  LazyAboutItemTitle: LazyComponent<typeof import("../../app/components/about/AboutItemTitle.vue")['default']>
  LazyAboutContactCards: LazyComponent<typeof import("../../app/components/about/ContactCards.vue")['default']>
  LazyAboutDonateCard: LazyComponent<typeof import("../../app/components/about/DonateCard.vue")['default']>
  LazyAboutProfileContent: LazyComponent<typeof import("../../app/components/about/ProfileContent.vue")['default']>
  LazyAboutSiteInfo: LazyComponent<typeof import("../../app/components/about/SiteInfo.vue")['default']>
  LazyAdminAboutItemFields: LazyComponent<typeof import("../../app/components/admin/AboutItemFields.vue")['default']>
  LazyAdminAboutSettingsFields: LazyComponent<typeof import("../../app/components/admin/AboutSettingsFields.vue")['default']>
  LazyAdminAboutSupportFields: LazyComponent<typeof import("../../app/components/admin/AboutSupportFields.vue")['default']>
  LazyAdminActionBar: LazyComponent<typeof import("../../app/components/admin/ActionBar.vue")['default']>
  LazyAdminActiveSessions: LazyComponent<typeof import("../../app/components/admin/ActiveSessions.vue")['default']>
  LazyAdminAlbumForm: LazyComponent<typeof import("../../app/components/admin/AlbumForm.vue")['default']>
  LazyAdminAlbumPhotoManager: LazyComponent<typeof import("../../app/components/admin/AlbumPhotoManager.vue")['default']>
  LazyAdminAuditLog: LazyComponent<typeof import("../../app/components/admin/AuditLog.vue")['default']>
  LazyAdminBackLink: LazyComponent<typeof import("../../app/components/admin/BackLink.vue")['default']>
  LazyAdminBatchBar: LazyComponent<typeof import("../../app/components/admin/BatchBar.vue")['default']>
  LazyAdminCollectionActions: LazyComponent<typeof import("../../app/components/admin/CollectionActions.vue")['default']>
  LazyAdminCollectionItem: LazyComponent<typeof import("../../app/components/admin/CollectionItem.vue")['default']>
  LazyAdminCollectionPagination: LazyComponent<typeof import("../../app/components/admin/CollectionPagination.vue")['default']>
  LazyAdminCommandPalette: LazyComponent<typeof import("../../app/components/admin/CommandPalette.vue")['default']>
  LazyAdminCommandPaletteTrigger: LazyComponent<typeof import("../../app/components/admin/CommandPaletteTrigger.vue")['default']>
  LazyAdminCommentContext: LazyComponent<typeof import("../../app/components/admin/CommentContext.vue")['default']>
  LazyAdminCommentFilters: LazyComponent<typeof import("../../app/components/admin/CommentFilters.vue")['default']>
  LazyAdminCommentItem: LazyComponent<typeof import("../../app/components/admin/CommentItem.vue")['default']>
  LazyAdminCommentPolicy: LazyComponent<typeof import("../../app/components/admin/CommentPolicy.vue")['default']>
  LazyAdminCommentReplyForm: LazyComponent<typeof import("../../app/components/admin/CommentReplyForm.vue")['default']>
  LazyAdminContentRelations: LazyComponent<typeof import("../../app/components/admin/ContentRelations.vue")['default']>
  LazyAdminEmptyState: LazyComponent<typeof import("../../app/components/admin/EmptyState.vue")['default']>
  LazyAdminFilterBar: LazyComponent<typeof import("../../app/components/admin/FilterBar.vue")['default']>
  LazyAdminFlashCommentItem: LazyComponent<typeof import("../../app/components/admin/FlashCommentItem.vue")['default']>
  LazyAdminGalleryForm: LazyComponent<typeof import("../../app/components/admin/GalleryForm.vue")['default']>
  LazyAdminGalleryFormImage: LazyComponent<typeof import("../../app/components/admin/GalleryFormImage.vue")['default']>
  LazyAdminGalleryFormNotices: LazyComponent<typeof import("../../app/components/admin/GalleryFormNotices.vue")['default']>
  LazyAdminGalleryRecoveryDetails: LazyComponent<typeof import("../../app/components/admin/GalleryRecoveryDetails.vue")['default']>
  LazyAdminGuestbookFilters: LazyComponent<typeof import("../../app/components/admin/GuestbookFilters.vue")['default']>
  LazyAdminGuestbookItem: LazyComponent<typeof import("../../app/components/admin/GuestbookItem.vue")['default']>
  LazyAdminLinkApplicationItem: LazyComponent<typeof import("../../app/components/admin/LinkApplicationItem.vue")['default']>
  LazyAdminLinkEditorForm: LazyComponent<typeof import("../../app/components/admin/LinkEditorForm.vue")['default']>
  LazyAdminLinkRecoveryDetails: LazyComponent<typeof import("../../app/components/admin/LinkRecoveryDetails.vue")['default']>
  LazyAdminListSkeleton: LazyComponent<typeof import("../../app/components/admin/ListSkeleton.vue")['default']>
  LazyAdminMaintenanceDiagnostics: LazyComponent<typeof import("../../app/components/admin/MaintenanceDiagnostics.vue")['default']>
  LazyAdminMaintenanceExport: LazyComponent<typeof import("../../app/components/admin/MaintenanceExport.vue")['default']>
  LazyAdminMaintenanceFullBackup: LazyComponent<typeof import("../../app/components/admin/MaintenanceFullBackup.vue")['default']>
  LazyAdminMaintenanceImportForm: LazyComponent<typeof import("../../app/components/admin/MaintenanceImportForm.vue")['default']>
  LazyAdminMaintenanceImportJob: LazyComponent<typeof import("../../app/components/admin/MaintenanceImportJob.vue")['default']>
  LazyAdminMaintenanceImportPlan: LazyComponent<typeof import("../../app/components/admin/MaintenanceImportPlan.vue")['default']>
  LazyAdminMaintenanceImportResult: LazyComponent<typeof import("../../app/components/admin/MaintenanceImportResult.vue")['default']>
  LazyAdminMaintenanceRecentImports: LazyComponent<typeof import("../../app/components/admin/MaintenanceRecentImports.vue")['default']>
  LazyAdminMediaLibrary: LazyComponent<typeof import("../../app/components/admin/MediaLibrary.vue")['default']>
  LazyAdminMediaLibraryBatchBar: LazyComponent<typeof import("../../app/components/admin/MediaLibraryBatchBar.vue")['default']>
  LazyAdminMediaLibraryCard: LazyComponent<typeof import("../../app/components/admin/MediaLibraryCard.vue")['default']>
  LazyAdminMediaLibraryFilters: LazyComponent<typeof import("../../app/components/admin/MediaLibraryFilters.vue")['default']>
  LazyAdminMediaLibraryReferences: LazyComponent<typeof import("../../app/components/admin/MediaLibraryReferences.vue")['default']>
  LazyAdminMediaLibraryResults: LazyComponent<typeof import("../../app/components/admin/MediaLibraryResults.vue")['default']>
  LazyAdminMediaLibraryUpload: LazyComponent<typeof import("../../app/components/admin/MediaLibraryUpload.vue")['default']>
  LazyAdminMediaPicker: LazyComponent<typeof import("../../app/components/admin/MediaPicker.vue")['default']>
  LazyAdminMediaWorkspace: LazyComponent<typeof import("../../app/components/admin/MediaWorkspace.vue")['default']>
  LazyAdminModerationItem: LazyComponent<typeof import("../../app/components/admin/ModerationItem.vue")['default']>
  LazyAdminModerationPagination: LazyComponent<typeof import("../../app/components/admin/ModerationPagination.vue")['default']>
  LazyAdminMomentCommentItem: LazyComponent<typeof import("../../app/components/admin/MomentCommentItem.vue")['default']>
  LazyAdminMomentForm: LazyComponent<typeof import("../../app/components/admin/MomentForm.vue")['default']>
  LazyAdminMomentFormImages: LazyComponent<typeof import("../../app/components/admin/MomentFormImages.vue")['default']>
  LazyAdminMomentFormLinkFields: LazyComponent<typeof import("../../app/components/admin/MomentFormLinkFields.vue")['default']>
  LazyAdminMomentFormNotices: LazyComponent<typeof import("../../app/components/admin/MomentFormNotices.vue")['default']>
  LazyAdminMomentListFilters: LazyComponent<typeof import("../../app/components/admin/MomentListFilters.vue")['default']>
  LazyAdminMomentListItem: LazyComponent<typeof import("../../app/components/admin/MomentListItem.vue")['default']>
  LazyAdminMoreMenu: LazyComponent<typeof import("../../app/components/admin/MoreMenu.vue")['default']>
  LazyAdminNavigation: LazyComponent<typeof import("../../app/components/admin/Navigation.vue")['default']>
  LazyAdminNotificationDetail: LazyComponent<typeof import("../../app/components/admin/NotificationDetail.vue")['default']>
  LazyAdminNotificationItem: LazyComponent<typeof import("../../app/components/admin/NotificationItem.vue")['default']>
  LazyAdminNotificationToolbar: LazyComponent<typeof import("../../app/components/admin/NotificationToolbar.vue")['default']>
  LazyAdminOperationTask: LazyComponent<typeof import("../../app/components/admin/OperationTask.vue")['default']>
  LazyAdminOperationsSummary: LazyComponent<typeof import("../../app/components/admin/OperationsSummary.vue")['default']>
  LazyAdminOverviewDrafts: LazyComponent<typeof import("../../app/components/admin/OverviewDrafts.vue")['default']>
  LazyAdminOverviewMetrics: LazyComponent<typeof import("../../app/components/admin/OverviewMetrics.vue")['default']>
  LazyAdminOverviewRecent: LazyComponent<typeof import("../../app/components/admin/OverviewRecent.vue")['default']>
  LazyAdminOverviewTasks: LazyComponent<typeof import("../../app/components/admin/OverviewTasks.vue")['default']>
  LazyAdminPageHeader: LazyComponent<typeof import("../../app/components/admin/PageHeader.vue")['default']>
  LazyAdminPostBatch: LazyComponent<typeof import("../../app/components/admin/PostBatch.vue")['default']>
  LazyAdminPostBatchHistory: LazyComponent<typeof import("../../app/components/admin/PostBatchHistory.vue")['default']>
  LazyAdminPostConflict: LazyComponent<typeof import("../../app/components/admin/PostConflict.vue")['default']>
  LazyAdminPostEditor: LazyComponent<typeof import("../../app/components/admin/PostEditor.vue")['default']>
  LazyAdminPostEditorCover: LazyComponent<typeof import("../../app/components/admin/PostEditorCover.vue")['default']>
  LazyAdminPostEditorReading: LazyComponent<typeof import("../../app/components/admin/PostEditorReading.vue")['default']>
  LazyAdminPostEditorSeo: LazyComponent<typeof import("../../app/components/admin/PostEditorSeo.vue")['default']>
  LazyAdminPostHistory: LazyComponent<typeof import("../../app/components/admin/PostHistory.vue")['default']>
  LazyAdminPostListBatchBar: LazyComponent<typeof import("../../app/components/admin/PostListBatchBar.vue")['default']>
  LazyAdminPostListFilters: LazyComponent<typeof import("../../app/components/admin/PostListFilters.vue")['default']>
  LazyAdminPostListPagination: LazyComponent<typeof import("../../app/components/admin/PostListPagination.vue")['default']>
  LazyAdminPostListTable: LazyComponent<typeof import("../../app/components/admin/PostListTable.vue")['default']>
  LazyAdminPostOutline: LazyComponent<typeof import("../../app/components/admin/PostOutline.vue")['default']>
  LazyAdminPostPreviewLink: LazyComponent<typeof import("../../app/components/admin/PostPreviewLink.vue")['default']>
  LazyAdminPostPublishDialog: LazyComponent<typeof import("../../app/components/admin/PostPublishDialog.vue")['default']>
  LazyAdminPostWorkspace: LazyComponent<typeof import("../../app/components/admin/PostWorkspace.vue")['default']>
  LazyAdminPresenceSettings: LazyComponent<typeof import("../../app/components/admin/PresenceSettings.vue")['default']>
  LazyAdminProjectForm: LazyComponent<typeof import("../../app/components/admin/ProjectForm.vue")['default']>
  LazyAdminProjectFormCover: LazyComponent<typeof import("../../app/components/admin/ProjectFormCover.vue")['default']>
  LazyAdminProjectFormLinks: LazyComponent<typeof import("../../app/components/admin/ProjectFormLinks.vue")['default']>
  LazyAdminProjectFormNotices: LazyComponent<typeof import("../../app/components/admin/ProjectFormNotices.vue")['default']>
  LazyAdminProjectFormTags: LazyComponent<typeof import("../../app/components/admin/ProjectFormTags.vue")['default']>
  LazyAdminProjectRecoveryDetails: LazyComponent<typeof import("../../app/components/admin/ProjectRecoveryDetails.vue")['default']>
  LazyAdminReleaseBadge: LazyComponent<typeof import("../../app/components/admin/ReleaseBadge.vue")['default']>
  LazyAdminReleaseList: LazyComponent<typeof import("../../app/components/admin/ReleaseList.vue")['default']>
  LazyAdminShellSidebar: LazyComponent<typeof import("../../app/components/admin/ShellSidebar.vue")['default']>
  LazyAdminShellTabBar: LazyComponent<typeof import("../../app/components/admin/ShellTabBar.vue")['default']>
  LazyAdminSiteHistory: LazyComponent<typeof import("../../app/components/admin/SiteHistory.vue")['default']>
  LazyAdminSiteNavFooterInfo: LazyComponent<typeof import("../../app/components/admin/SiteNavFooterInfo.vue")['default']>
  LazyAdminSiteNavFooterLinks: LazyComponent<typeof import("../../app/components/admin/SiteNavFooterLinks.vue")['default']>
  LazyAdminSiteNavNavigationList: LazyComponent<typeof import("../../app/components/admin/SiteNavNavigationList.vue")['default']>
  LazyAdminSiteNavQuotes: LazyComponent<typeof import("../../app/components/admin/SiteNavQuotes.vue")['default']>
  LazyAdminSiteNavRowActions: LazyComponent<typeof import("../../app/components/admin/SiteNavRowActions.vue")['default']>
  LazyAdminSiteNavigationFields: LazyComponent<typeof import("../../app/components/admin/SiteNavigationFields.vue")['default']>
  LazyAdminSiteProfileFields: LazyComponent<typeof import("../../app/components/admin/SiteProfileFields.vue")['default']>
  LazyAdminSiteSeoFields: LazyComponent<typeof import("../../app/components/admin/SiteSeoFields.vue")['default']>
  LazyAdminSiteSettingsPreview: LazyComponent<typeof import("../../app/components/admin/SiteSettingsPreview.vue")['default']>
  LazyAdminSiteSocialFields: LazyComponent<typeof import("../../app/components/admin/SiteSocialFields.vue")['default']>
  LazyAdminStatusBadge: LazyComponent<typeof import("../../app/components/admin/StatusBadge.vue")['default']>
  LazyAdminTaxonomyEditor: LazyComponent<typeof import("../../app/components/admin/TaxonomyEditor.vue")['default']>
  LazyAdminTaxonomyGroup: LazyComponent<typeof import("../../app/components/admin/TaxonomyGroup.vue")['default']>
  LazyAdminTaxonomyRow: LazyComponent<typeof import("../../app/components/admin/TaxonomyRow.vue")['default']>
  LazyAdminTrafficMap: LazyComponent<typeof import("../../app/components/admin/TrafficMap.client.vue")['default']>
  LazyAdminTrafficRanking: LazyComponent<typeof import("../../app/components/admin/TrafficRanking.vue")['default']>
  LazyAdminTrafficRecentVisits: LazyComponent<typeof import("../../app/components/admin/TrafficRecentVisits.vue")['default']>
  LazyAdminTrendBars: LazyComponent<typeof import("../../app/components/admin/TrendBars.vue")['default']>
  LazyAlbumCard: LazyComponent<typeof import("../../app/components/album/AlbumCard.vue")['default']>
  LazyAlbumGrid: LazyComponent<typeof import("../../app/components/album/AlbumGrid.vue")['default']>
  LazyAlbumLightBox: LazyComponent<typeof import("../../app/components/album/AlbumLightBox.vue")['default']>
  LazyAlbumPhotoGrid: LazyComponent<typeof import("../../app/components/album/AlbumPhotoGrid.vue")['default']>
  LazyArticleArchiveItem: LazyComponent<typeof import("../../app/components/article/ArchiveItem.vue")['default']>
  LazyArticleArchiveStats: LazyComponent<typeof import("../../app/components/article/ArchiveStats.vue")['default']>
  LazyArticleArchiveTimeline: LazyComponent<typeof import("../../app/components/article/ArchiveTimeline.vue")['default']>
  LazyArticleContent: LazyComponent<typeof import("../../app/components/article/ArticleContent.vue")['default']>
  LazyArticleNav: LazyComponent<typeof import("../../app/components/article/ArticleNav.vue")['default']>
  LazyArticleReaders: LazyComponent<typeof import("../../app/components/article/ArticleReaders.vue")['default']>
  LazyArticleStatsBar: LazyComponent<typeof import("../../app/components/article/ArticleStatsBar.vue")['default']>
  LazyArticleCodeCopyButton: LazyComponent<typeof import("../../app/components/article/CodeCopyButton.vue")['default']>
  LazyArticleCommentBubble: LazyComponent<typeof import("../../app/components/article/CommentBubble.vue")['default']>
  LazyArticleCommentSection: LazyComponent<typeof import("../../app/components/article/CommentSection.vue")['default']>
  LazyArticleHeadingAnchorButton: LazyComponent<typeof import("../../app/components/article/HeadingAnchorButton.vue")['default']>
  LazyArticleImageLightbox: LazyComponent<typeof import("../../app/components/article/ImageLightbox.vue")['default']>
  LazyArticleMarkdown: LazyComponent<typeof import("../../app/components/article/Markdown.vue")['default']>
  LazyArticleReadingResume: LazyComponent<typeof import("../../app/components/article/ReadingResume.vue")['default']>
  LazyArticleRelatedPosts: LazyComponent<typeof import("../../app/components/article/RelatedPosts.vue")['default']>
  LazyArticleStickyHeader: LazyComponent<typeof import("../../app/components/article/StickyHeader.vue")['default']>
  LazyArticleTableOfContents: LazyComponent<typeof import("../../app/components/article/TableOfContents.vue")['default']>
  LazyAuthForgotForm: LazyComponent<typeof import("../../app/components/auth/AuthForgotForm.vue")['default']>
  LazyAuthLoginForm: LazyComponent<typeof import("../../app/components/auth/AuthLoginForm.vue")['default']>
  LazyAuthModal: LazyComponent<typeof import("../../app/components/auth/AuthModal.vue")['default']>
  LazyAuthPanel: LazyComponent<typeof import("../../app/components/auth/AuthPanel.vue")['default']>
  LazyAuthRegisterForm: LazyComponent<typeof import("../../app/components/auth/AuthRegisterForm.vue")['default']>
  LazyBlogAppearanceEntry: LazyComponent<typeof import("../../app/components/blog/AppearanceEntry.vue")['default']>
  LazyBlogPostCard: LazyComponent<typeof import("../../app/components/blog/PostCard.vue")['default']>
  LazyBlogPostCardList: LazyComponent<typeof import("../../app/components/blog/PostCardList.vue")['default']>
  LazyBlogPostCardMeta: LazyComponent<typeof import("../../app/components/blog/PostCardMeta.vue")['default']>
  LazyBlogPostDisplayModeToggle: LazyComponent<typeof import("../../app/components/blog/PostDisplayModeToggle.vue")['default']>
  LazyBlogPostPaginationBar: LazyComponent<typeof import("../../app/components/blog/PostPaginationBar.vue")['default']>
  LazyBlogPostTabs: LazyComponent<typeof import("../../app/components/blog/PostTabs.vue")['default']>
  LazyBlogPostTaxonomyPage: LazyComponent<typeof import("../../app/components/blog/PostTaxonomyPage.vue")['default']>
  LazyBlogRecentPosts: LazyComponent<typeof import("../../app/components/blog/RecentPosts.vue")['default']>
  LazyBlogRssSubscribeLinks: LazyComponent<typeof import("../../app/components/blog/RssSubscribeLinks.vue")['default']>
  LazyBlogRssSubscribeModal: LazyComponent<typeof import("../../app/components/blog/RssSubscribeModal.vue")['default']>
  LazyBlogSetupWatermark: LazyComponent<typeof import("../../app/components/blog/SetupWatermark.vue")['default']>
  LazyBlogSubscribeCard: LazyComponent<typeof import("../../app/components/blog/SubscribeCard.vue")['default']>
  LazyBlogThemeSwitcher: LazyComponent<typeof import("../../app/components/blog/ThemeSwitcher.vue")['default']>
  LazyCommonAppLoadingScreen: LazyComponent<typeof import("../../app/components/common/AppLoadingScreen.vue")['default']>
  LazyCommonAppLoadingTopBar: LazyComponent<typeof import("../../app/components/common/AppLoadingTopBar.vue")['default']>
  LazyCommonAppearanceDrawer: LazyComponent<typeof import("../../app/components/common/AppearanceDrawer.vue")['default']>
  LazyCommonBaseCard: LazyComponent<typeof import("../../app/components/common/BaseCard.vue")['default']>
  LazyCommonCodeBlock: LazyComponent<typeof import("../../app/components/common/CodeBlock.vue")['default']>
  LazyCommonContentImage: LazyComponent<typeof import("../../app/components/common/ContentImage.vue")['default']>
  LazyCommonContextDrawer: LazyComponent<typeof import("../../app/components/common/ContextDrawer.vue")['default']>
  LazyCommonCustomScrollbar: LazyComponent<typeof import("../../app/components/common/CustomScrollbar.vue")['default']>
  LazyCommonDatePicker: LazyComponent<typeof import("../../app/components/common/DatePicker.vue")['default']>
  LazyCommonDatePickerPanel: LazyComponent<typeof import("../../app/components/common/DatePickerPanel.vue")['default']>
  LazyCommonGuestIdentityForm: LazyComponent<typeof import("../../app/components/common/GuestIdentityForm.vue")['default']>
  LazyCommonGuestIdentityModal: LazyComponent<typeof import("../../app/components/common/GuestIdentityModal.vue")['default']>
  LazyCommonImageFailure: LazyComponent<typeof import("../../app/components/common/ImageFailure.vue")['default']>
  LazyCommonImageFrame: LazyComponent<typeof import("../../app/components/common/ImageFrame.vue")['default']>
  LazyCommonKeyboardShortcutsHelp: LazyComponent<typeof import("../../app/components/common/KeyboardShortcutsHelp.vue")['default']>
  LazyCommonLiveOnlineBadge: LazyComponent<typeof import("../../app/components/common/LiveOnlineBadge.vue")['default']>
  LazyCommonMarkdownImages: LazyComponent<typeof import("../../app/components/common/MarkdownImages.vue")['default']>
  LazyCommonPageFrame: LazyComponent<typeof import("../../app/components/common/PageFrame.vue")['default']>
  LazyCommonPageHeader: LazyComponent<typeof import("../../app/components/common/PageHeader.vue")['default']>
  LazyCommonReadingProgress: LazyComponent<typeof import("../../app/components/common/ReadingProgress.vue")['default']>
  LazyCommonRelatedContent: LazyComponent<typeof import("../../app/components/common/RelatedContent.vue")['default']>
  LazyCommonRequestFeedback: LazyComponent<typeof import("../../app/components/common/RequestFeedback.vue")['default']>
  LazyCommonSearchBox: LazyComponent<typeof import("../../app/components/common/SearchBox.vue")['default']>
  LazyCommonSearchHighlight: LazyComponent<typeof import("../../app/components/common/SearchHighlight.vue")['default']>
  LazyCommonSearchModal: LazyComponent<typeof import("../../app/components/common/SearchModal.vue")['default']>
  LazyCommonShareButtons: LazyComponent<typeof import("../../app/components/common/ShareButtons.vue")['default']>
  LazyCommonSiteAnnouncement: LazyComponent<typeof import("../../app/components/common/SiteAnnouncement.vue")['default']>
  LazyCommonStateBlock: LazyComponent<typeof import("../../app/components/common/StateBlock.vue")['default']>
  LazyCommonSubmissionTrap: LazyComponent<typeof import("../../app/components/common/SubmissionTrap.vue")['default']>
  LazyCommonThemeLoadError: LazyComponent<typeof import("../../app/components/common/ThemeLoadError.vue")['default']>
  LazyCommonThemeSidebarPortal: LazyComponent<typeof import("../../app/components/common/ThemeSidebarPortal.vue")['default']>
  LazyCommonToastContainer: LazyComponent<typeof import("../../app/components/common/ToastContainer.vue")['default']>
  LazyCommonTooltip: LazyComponent<typeof import("../../app/components/common/Tooltip.vue")['default']>
  LazyCommonAppearanceAnimationSection: LazyComponent<typeof import("../../app/components/common/appearance/AppearanceAnimationSection.vue")['default']>
  LazyCommonAppearanceColorModeSection: LazyComponent<typeof import("../../app/components/common/appearance/AppearanceColorModeSection.vue")['default']>
  LazyCommonAppearanceThemeSection: LazyComponent<typeof import("../../app/components/common/appearance/AppearanceThemeSection.vue")['default']>
  LazyCommonScrollbarBackToTop: LazyComponent<typeof import("../../app/components/common/scrollbar/ScrollbarBackToTop.vue")['default']>
  LazyCommonScrollbarTrack: LazyComponent<typeof import("../../app/components/common/scrollbar/ScrollbarTrack.vue")['default']>
  LazyCommonSearchModalGroup: LazyComponent<typeof import("../../app/components/common/search/SearchModalGroup.vue")['default']>
  LazyCommonSearchModalHint: LazyComponent<typeof import("../../app/components/common/search/SearchModalHint.vue")['default']>
  LazyDevDebugPanel: LazyComponent<typeof import("../../app/components/dev/DevDebugPanel.vue")['default']>
  LazyDevPreviewBadge: LazyComponent<typeof import("../../app/components/dev/DevPreviewBadge.vue")['default']>
  LazyDevDebugAuthSection: LazyComponent<typeof import("../../app/components/dev/debug/DevDebugAuthSection.vue")['default']>
  LazyDevDebugEnvSection: LazyComponent<typeof import("../../app/components/dev/debug/DevDebugEnvSection.vue")['default']>
  LazyDevDebugFab: LazyComponent<typeof import("../../app/components/dev/debug/DevDebugFab.vue")['default']>
  LazyDevDebugHeader: LazyComponent<typeof import("../../app/components/dev/debug/DevDebugHeader.vue")['default']>
  LazyDevDebugPreviewSection: LazyComponent<typeof import("../../app/components/dev/debug/DevDebugPreviewSection.vue")['default']>
  LazyDevDebugRouteSection: LazyComponent<typeof import("../../app/components/dev/debug/DevDebugRouteSection.vue")['default']>
  LazyDevDebugViewportSection: LazyComponent<typeof import("../../app/components/dev/debug/DevDebugViewportSection.vue")['default']>
  LazyFlashAISearchModal: LazyComponent<typeof import("../../app/components/flash/FlashAISearchModal.vue")['default']>
  LazyFlashDetailNav: LazyComponent<typeof import("../../app/components/flash/FlashDetailNav.vue")['default']>
  LazyFlashEditor: LazyComponent<typeof import("../../app/components/flash/FlashEditor.vue")['default']>
  LazyFlashEditorHeader: LazyComponent<typeof import("../../app/components/flash/FlashEditorHeader.vue")['default']>
  LazyFlashEditorImages: LazyComponent<typeof import("../../app/components/flash/FlashEditorImages.vue")['default']>
  LazyFlashEditorToolbar: LazyComponent<typeof import("../../app/components/flash/FlashEditorToolbar.vue")['default']>
  LazyFlashImageGrid: LazyComponent<typeof import("../../app/components/flash/FlashImageGrid.vue")['default']>
  LazyFlashImageLightBox: LazyComponent<typeof import("../../app/components/flash/FlashImageLightBox.vue")['default']>
  LazyFlashNoteCard: LazyComponent<typeof import("../../app/components/flash/FlashNoteCard.vue")['default']>
  LazyFlashNoteCardComments: LazyComponent<typeof import("../../app/components/flash/FlashNoteCardComments.vue")['default']>
  LazyFlashNoteCardFooter: LazyComponent<typeof import("../../app/components/flash/FlashNoteCardFooter.vue")['default']>
  LazyFlashNoteList: LazyComponent<typeof import("../../app/components/flash/FlashNoteList.vue")['default']>
  LazyFlashPageFilters: LazyComponent<typeof import("../../app/components/flash/FlashPageFilters.vue")['default']>
  LazyFlashPageHeader: LazyComponent<typeof import("../../app/components/flash/FlashPageHeader.vue")['default']>
  LazyFlashPageSidebar: LazyComponent<typeof import("../../app/components/flash/FlashPageSidebar.vue")['default']>
  LazyGalleryFilter: LazyComponent<typeof import("../../app/components/gallery/GalleryFilter.vue")['default']>
  LazyGalleryGrid: LazyComponent<typeof import("../../app/components/gallery/GalleryGrid.vue")['default']>
  LazyGalleryItem: LazyComponent<typeof import("../../app/components/gallery/GalleryItem.vue")['default']>
  LazyGalleryStats: LazyComponent<typeof import("../../app/components/gallery/GalleryStats.vue")['default']>
  LazyGalleryGearCard: LazyComponent<typeof import("../../app/components/gallery/GearCard.vue")['default']>
  LazyGalleryLightBox: LazyComponent<typeof import("../../app/components/gallery/LightBox.vue")['default']>
  LazyGuestbookActiveMembers: LazyComponent<typeof import("../../app/components/guestbook/ActiveMembers.vue")['default']>
  LazyGuestbookChatRules: LazyComponent<typeof import("../../app/components/guestbook/ChatRules.vue")['default']>
  LazyGuestbookChatStats: LazyComponent<typeof import("../../app/components/guestbook/ChatStats.vue")['default']>
  LazyGuestbookEmptyState: LazyComponent<typeof import("../../app/components/guestbook/EmptyState.vue")['default']>
  LazyGuestbookComposer: LazyComponent<typeof import("../../app/components/guestbook/GuestbookComposer.vue")['default']>
  LazyGuestbookFeedFeedback: LazyComponent<typeof import("../../app/components/guestbook/GuestbookFeedFeedback.vue")['default']>
  LazyGuestbookHeader: LazyComponent<typeof import("../../app/components/guestbook/GuestbookHeader.vue")['default']>
  LazyGuestbookHistoryLoader: LazyComponent<typeof import("../../app/components/guestbook/GuestbookHistoryLoader.vue")['default']>
  LazyGuestbookNavPills: LazyComponent<typeof import("../../app/components/guestbook/GuestbookNavPills.vue")['default']>
  LazyGuestbookOverlays: LazyComponent<typeof import("../../app/components/guestbook/GuestbookOverlays.vue")['default']>
  LazyGuestbookMessageBubble: LazyComponent<typeof import("../../app/components/guestbook/MessageBubble.vue")['default']>
  LazyGuestbookMessageBubbleActions: LazyComponent<typeof import("../../app/components/guestbook/MessageBubbleActions.vue")['default']>
  LazyGuestbookMessageBubbleAvatar: LazyComponent<typeof import("../../app/components/guestbook/MessageBubbleAvatar.vue")['default']>
  LazyGuestbookMessageBubbleExtras: LazyComponent<typeof import("../../app/components/guestbook/MessageBubbleExtras.vue")['default']>
  LazyGuestbookMessageBubbleMeta: LazyComponent<typeof import("../../app/components/guestbook/MessageBubbleMeta.vue")['default']>
  LazyGuestbookMessageBubbleReply: LazyComponent<typeof import("../../app/components/guestbook/MessageBubbleReply.vue")['default']>
  LazyGuestbookMessageInput: LazyComponent<typeof import("../../app/components/guestbook/MessageInput.vue")['default']>
  LazyGuestbookMessageInputFooter: LazyComponent<typeof import("../../app/components/guestbook/MessageInputFooter.vue")['default']>
  LazyGuestbookMessageInputReplyBar: LazyComponent<typeof import("../../app/components/guestbook/MessageInputReplyBar.vue")['default']>
  LazyGuestbookMessageList: LazyComponent<typeof import("../../app/components/guestbook/MessageList.vue")['default']>
  LazyGuestbookMessageSkeleton: LazyComponent<typeof import("../../app/components/guestbook/MessageSkeleton.vue")['default']>
  LazyGuestbookOverview: LazyComponent<typeof import("../../app/components/guestbook/Overview.vue")['default']>
  LazyGuestbookPinnedMessage: LazyComponent<typeof import("../../app/components/guestbook/PinnedMessage.vue")['default']>
  LazyLayoutLocaleSwitch: LazyComponent<typeof import("../../app/components/layout/LocaleSwitch.vue")['default']>
  LazyLayoutMobileNav: LazyComponent<typeof import("../../app/components/layout/MobileNav.vue")['default']>
  LazyLayoutSkipLinks: LazyComponent<typeof import("../../app/components/layout/SkipLinks.vue")['default']>
  LazyLayoutStatusFooter: LazyComponent<typeof import("../../app/components/layout/StatusFooter.vue")['default']>
  LazyLinkApplicationForm: LazyComponent<typeof import("../../app/components/link/LinkApplicationForm.vue")['default']>
  LazyLinkCard: LazyComponent<typeof import("../../app/components/link/LinkCard.vue")['default']>
  LazyLinkForm: LazyComponent<typeof import("../../app/components/link/LinkForm.vue")['default']>
  LazyLinkGrid: LazyComponent<typeof import("../../app/components/link/LinkGrid.vue")['default']>
  LazyLinkPagination: LazyComponent<typeof import("../../app/components/link/LinkPagination.vue")['default']>
  LazyLinkRules: LazyComponent<typeof import("../../app/components/link/LinkRules.vue")['default']>
  LazyLinkSidebarContent: LazyComponent<typeof import("../../app/components/link/LinkSidebarContent.vue")['default']>
  LazyLinkStats: LazyComponent<typeof import("../../app/components/link/LinkStats.vue")['default']>
  LazyLinkToolbar: LazyComponent<typeof import("../../app/components/link/LinkToolbar.vue")['default']>
  LazyLinkSiteInfoCard: LazyComponent<typeof import("../../app/components/link/SiteInfoCard.vue")['default']>
  LazyMomentInfoDrawer: LazyComponent<typeof import("../../app/components/moment/InfoDrawer.vue")['default']>
  LazyMomentInteractionDialogs: LazyComponent<typeof import("../../app/components/moment/InteractionDialogs.vue")['default']>
  LazyMomentArticleCard: LazyComponent<typeof import("../../app/components/moment/MomentArticleCard.vue")['default']>
  LazyMomentCard: LazyComponent<typeof import("../../app/components/moment/MomentCard.vue")['default']>
  LazyMomentCardFooter: LazyComponent<typeof import("../../app/components/moment/MomentCardFooter.vue")['default']>
  LazyMomentCardImages: LazyComponent<typeof import("../../app/components/moment/MomentCardImages.vue")['default']>
  LazyMomentCommentReplyBar: LazyComponent<typeof import("../../app/components/moment/MomentCommentReplyBar.vue")['default']>
  LazyMomentCommentSection: LazyComponent<typeof import("../../app/components/moment/MomentCommentSection.vue")['default']>
  LazyMomentDetailNav: LazyComponent<typeof import("../../app/components/moment/MomentDetailNav.vue")['default']>
  LazyMomentFilterSummary: LazyComponent<typeof import("../../app/components/moment/MomentFilterSummary.vue")['default']>
  LazyMomentLightBox: LazyComponent<typeof import("../../app/components/moment/MomentLightBox.vue")['default']>
  LazyMomentLinkCard: LazyComponent<typeof import("../../app/components/moment/MomentLinkCard.vue")['default']>
  LazyMomentList: LazyComponent<typeof import("../../app/components/moment/MomentList.vue")['default']>
  LazyMomentReactions: LazyComponent<typeof import("../../app/components/moment/MomentReactions.vue")['default']>
  LazyMomentUserPopover: LazyComponent<typeof import("../../app/components/moment/MomentUserPopover.vue")['default']>
  LazyProjectCard: LazyComponent<typeof import("../../app/components/project/ProjectCard.vue")['default']>
  LazyProjectFocusSection: LazyComponent<typeof import("../../app/components/project/ProjectFocusSection.vue")['default']>
  LazyProjectGrid: LazyComponent<typeof import("../../app/components/project/ProjectGrid.vue")['default']>
  LazyProjectSidebarContent: LazyComponent<typeof import("../../app/components/project/ProjectSidebarContent.vue")['default']>
  LazyProjectStats: LazyComponent<typeof import("../../app/components/project/ProjectStats.vue")['default']>
  LazyProjectTechStackCard: LazyComponent<typeof import("../../app/components/project/TechStackCard.vue")['default']>
  LazyPromptCard: LazyComponent<typeof import("../../app/components/prompt/Card.vue")['default']>
  LazyPromptDetail: LazyComponent<typeof import("../../app/components/prompt/Detail.vue")['default']>
  LazyPromptDetailBody: LazyComponent<typeof import("../../app/components/prompt/DetailBody.vue")['default']>
  LazyPromptDetailToolbar: LazyComponent<typeof import("../../app/components/prompt/DetailToolbar.vue")['default']>
  LazyPromptEditor: LazyComponent<typeof import("../../app/components/prompt/Editor.vue")['default']>
  LazyPromptEditorComparison: LazyComponent<typeof import("../../app/components/prompt/EditorComparison.vue")['default']>
  LazyPromptEditorFields: LazyComponent<typeof import("../../app/components/prompt/EditorFields.vue")['default']>
  LazyPromptEditorFooter: LazyComponent<typeof import("../../app/components/prompt/EditorFooter.vue")['default']>
  LazyPromptEditorVisual: LazyComponent<typeof import("../../app/components/prompt/EditorVisual.vue")['default']>
  LazyPromptGrid: LazyComponent<typeof import("../../app/components/prompt/Grid.vue")['default']>
  LazyPromptAuthBanner: LazyComponent<typeof import("../../app/components/prompt/PromptAuthBanner.vue")['default']>
  LazyPromptFeedState: LazyComponent<typeof import("../../app/components/prompt/PromptFeedState.vue")['default']>
  LazyPromptIntro: LazyComponent<typeof import("../../app/components/prompt/PromptIntro.vue")['default']>
  LazyPromptPagination: LazyComponent<typeof import("../../app/components/prompt/PromptPagination.vue")['default']>
  LazyPromptToolbar: LazyComponent<typeof import("../../app/components/prompt/PromptToolbar.vue")['default']>
  LazySearchPagePagination: LazyComponent<typeof import("../../app/components/search/PagePagination.vue")['default']>
  LazySearchPageResultGroup: LazyComponent<typeof import("../../app/components/search/PageResultGroup.vue")['default']>
  LazySearchPageResultItem: LazyComponent<typeof import("../../app/components/search/PageResultItem.vue")['default']>
  LazySetupAccountStep: LazyComponent<typeof import("../../app/components/setup/SetupAccountStep.vue")['default']>
  LazySetupAvatarPicker: LazyComponent<typeof import("../../app/components/setup/SetupAvatarPicker.vue")['default']>
  LazySetupProfileStep: LazyComponent<typeof import("../../app/components/setup/SetupProfileStep.vue")['default']>
  LazySetupStatusPanel: LazyComponent<typeof import("../../app/components/setup/SetupStatusPanel.vue")['default']>
  LazySetupWizardActions: LazyComponent<typeof import("../../app/components/setup/SetupWizardActions.vue")['default']>
  LazySidebarCategoryCard: LazyComponent<typeof import("../../app/components/sidebar/CategoryCard.vue")['default']>
  LazySidebarFlashCalendarCard: LazyComponent<typeof import("../../app/components/sidebar/FlashCalendarCard.vue")['default']>
  LazySidebarFlashTimeCapsuleCard: LazyComponent<typeof import("../../app/components/sidebar/FlashTimeCapsuleCard.vue")['default']>
  LazySidebarHeatmapGrid: LazyComponent<typeof import("../../app/components/sidebar/HeatmapGrid.vue")['default']>
  LazySidebarMomentAuthorCard: LazyComponent<typeof import("../../app/components/sidebar/MomentAuthorCard.vue")['default']>
  LazySidebarMomentCalendarCard: LazyComponent<typeof import("../../app/components/sidebar/MomentCalendarCard.vue")['default']>
  LazySidebarMomentInteractionCard: LazyComponent<typeof import("../../app/components/sidebar/MomentInteractionCard.vue")['default']>
  LazySidebarMomentLocationCard: LazyComponent<typeof import("../../app/components/sidebar/MomentLocationCard.vue")['default']>
  LazySidebarMomentPhotoWallCard: LazyComponent<typeof import("../../app/components/sidebar/MomentPhotoWallCard.vue")['default']>
  LazySidebarMomentTimeCapsuleCard: LazyComponent<typeof import("../../app/components/sidebar/MomentTimeCapsuleCard.vue")['default']>
  LazySidebarMomentTopicCard: LazyComponent<typeof import("../../app/components/sidebar/MomentTopicCard.vue")['default']>
  LazySidebarPostFilters: LazyComponent<typeof import("../../app/components/sidebar/PostFilters.vue")['default']>
  LazySidebarReadingHistoryCard: LazyComponent<typeof import("../../app/components/sidebar/ReadingHistoryCard.vue")['default']>
  LazySidebarRightSidebar: LazyComponent<typeof import("../../app/components/sidebar/RightSidebar.vue")['default']>
  LazySidebarSiteStatsCard: LazyComponent<typeof import("../../app/components/sidebar/SiteStatsCard.vue")['default']>
  LazySidebarTagCloudCard: LazyComponent<typeof import("../../app/components/sidebar/TagCloudCard.vue")['default']>
  LazySubscriptionAdminSettings: LazyComponent<typeof import("../../app/components/subscription/AdminSettings.vue")['default']>
  LazySubscriptionAnnual: LazyComponent<typeof import("../../app/components/subscription/Annual.vue")['default']>
  LazySubscriptionCard: LazyComponent<typeof import("../../app/components/subscription/Card.vue")['default']>
  LazySubscriptionCardDetailDialog: LazyComponent<typeof import("../../app/components/subscription/CardDetailDialog.vue")['default']>
  LazySubscriptionChart: LazyComponent<typeof import("../../app/components/subscription/Chart.client.vue")['default']>
  LazySubscriptionEditor: LazyComponent<typeof import("../../app/components/subscription/Editor.vue")['default']>
  LazySubscriptionFields: LazyComponent<typeof import("../../app/components/subscription/Fields.vue")['default']>
  LazySubscriptionFilters: LazyComponent<typeof import("../../app/components/subscription/Filters.vue")['default']>
  LazySubscriptionForecast: LazyComponent<typeof import("../../app/components/subscription/Forecast.vue")['default']>
  LazySubscriptionHistory: LazyComponent<typeof import("../../app/components/subscription/History.vue")['default']>
  LazySubscriptionPausedPeriodsField: LazyComponent<typeof import("../../app/components/subscription/PausedPeriodsField.vue")['default']>
  LazySubscriptionRecovery: LazyComponent<typeof import("../../app/components/subscription/Recovery.vue")['default']>
  LazySubscriptionStats: LazyComponent<typeof import("../../app/components/subscription/Stats.vue")['default']>
  LazySubscriptionFooter: LazyComponent<typeof import("../../app/components/subscription/SubscriptionFooter.vue")['default']>
  LazySubscriptionLocalPanel: LazyComponent<typeof import("../../app/components/subscription/SubscriptionLocalPanel.vue")['default']>
  LazySubscriptionSourceNav: LazyComponent<typeof import("../../app/components/subscription/SubscriptionSourceNav.vue")['default']>
  LazySubscriptionToolbar: LazyComponent<typeof import("../../app/components/subscription/SubscriptionToolbar.vue")['default']>
  LazyTabAddBookmarkDialog: LazyComponent<typeof import("../../app/components/tab/TabAddBookmarkDialog.vue")['default']>
  LazyTabAddCategoryDialog: LazyComponent<typeof import("../../app/components/tab/TabAddCategoryDialog.vue")['default']>
  LazyTabBookmarkGrid: LazyComponent<typeof import("../../app/components/tab/TabBookmarkGrid.vue")['default']>
  LazyTabBookmarkItem: LazyComponent<typeof import("../../app/components/tab/TabBookmarkItem.vue")['default']>
  LazyTabCommandPalette: LazyComponent<typeof import("../../app/components/tab/TabCommandPalette.vue")['default']>
  LazyTabCommandPaletteItem: LazyComponent<typeof import("../../app/components/tab/TabCommandPaletteItem.vue")['default']>
  LazyTabCompactTools: LazyComponent<typeof import("../../app/components/tab/TabCompactTools.vue")['default']>
  LazyTabContextMenu: LazyComponent<typeof import("../../app/components/tab/TabContextMenu.vue")['default']>
  LazyTabGreetingHeader: LazyComponent<typeof import("../../app/components/tab/TabGreetingHeader.vue")['default']>
  LazyTabGuestNotice: LazyComponent<typeof import("../../app/components/tab/TabGuestNotice.vue")['default']>
  LazyTabIconPicker: LazyComponent<typeof import("../../app/components/tab/TabIconPicker.vue")['default']>
  LazyTabIconPickerUpload: LazyComponent<typeof import("../../app/components/tab/TabIconPickerUpload.vue")['default']>
  LazyTabImportDialog: LazyComponent<typeof import("../../app/components/tab/TabImportDialog.vue")['default']>
  LazyTabImportModeOptions: LazyComponent<typeof import("../../app/components/tab/TabImportModeOptions.vue")['default']>
  LazyTabSearchBar: LazyComponent<typeof import("../../app/components/tab/TabSearchBar.vue")['default']>
  LazyTabSettingsDrawer: LazyComponent<typeof import("../../app/components/tab/TabSettingsDrawer.vue")['default']>
  LazyTabSidebarAddCategory: LazyComponent<typeof import("../../app/components/tab/TabSidebarAddCategory.vue")['default']>
  LazyTabSidebarBottom: LazyComponent<typeof import("../../app/components/tab/TabSidebarBottom.vue")['default']>
  LazyTabSidebarFloating: LazyComponent<typeof import("../../app/components/tab/TabSidebarFloating.vue")['default']>
  LazyTabWallpaperLayer: LazyComponent<typeof import("../../app/components/tab/TabWallpaperLayer.vue")['default']>
  LazyTabSettingsAbout: LazyComponent<typeof import("../../app/components/tab/settings/TabSettingsAbout.vue")['default']>
  LazyTabSettingsData: LazyComponent<typeof import("../../app/components/tab/settings/TabSettingsData.vue")['default']>
  LazyTabSettingsIcon: LazyComponent<typeof import("../../app/components/tab/settings/TabSettingsIcon.vue")['default']>
  LazyTabSettingsLayout: LazyComponent<typeof import("../../app/components/tab/settings/TabSettingsLayout.vue")['default']>
  LazyTabSettingsProfile: LazyComponent<typeof import("../../app/components/tab/settings/TabSettingsProfile.vue")['default']>
  LazyTabSettingsSearch: LazyComponent<typeof import("../../app/components/tab/settings/TabSettingsSearch.vue")['default']>
  LazyTabSettingsSidebar: LazyComponent<typeof import("../../app/components/tab/settings/TabSettingsSidebar.vue")['default']>
  LazyTabSettingsTheme: LazyComponent<typeof import("../../app/components/tab/settings/TabSettingsTheme.vue")['default']>
  LazyTabSettingsTime: LazyComponent<typeof import("../../app/components/tab/settings/TabSettingsTime.vue")['default']>
  LazyThemeDefaultPostCard: LazyComponent<typeof import("../../app/components/theme/DefaultPostCard.vue")['default']>
  LazyThemeDefaultStatusFooter: LazyComponent<typeof import("../../app/components/theme/DefaultStatusFooter.vue")['default']>
  /**
   * Lazy-loaded version of `<NuxtWelcome>`.
   *
   * Displays the welcome screen used by new Nuxt projects.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
   */
  LazyNuxtWelcome: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  /**
   * Lazy-loaded version of `<NuxtLayout>`.
   *
   * Renders the selected layout around pages or error content.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
   */
  LazyNuxtLayout: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  /**
   * Lazy-loaded version of `<NuxtErrorBoundary>`.
   *
   * Catches client-side errors from its default slot and renders an error slot.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
   */
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  /**
   * Lazy-loaded version of `<ClientOnly>`.
   *
   * Renders its default slot only on the client, with an optional server fallback.
   *
   * @see https://nuxt.com/docs/4.x/api/components/client-only
   */
  LazyClientOnly: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/client-only")['default']>
  /**
   * Lazy-loaded version of `<DevOnly>`.
   *
   * Renders its content only during development.
   *
   * @see https://nuxt.com/docs/4.x/api/components/dev-only
   */
  LazyDevOnly: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  /**
   * Lazy-loaded version of `<NuxtLink>`.
   *
   * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
   */
  LazyNuxtLink: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  /**
   * Lazy-loaded version of `<NuxtLoadingIndicator>`.
   *
   * Displays a progress bar during page navigation.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
   */
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  /**
   * Lazy-loaded version of `<NuxtTime>`.
   *
   * Formats dates and times consistently across server and client using the user's locale.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
   */
  LazyNuxtTime: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  /**
   * Lazy-loaded version of `<NuxtRouteAnnouncer>`.
   *
   * Announces route changes to assistive technologies using the current page title.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
   */
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  /**
   * Lazy-loaded version of `<NuxtAnnouncer>`.
   *
   * Announces dynamic content changes to assistive technologies.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
   */
  LazyNuxtAnnouncer: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']>
  LazyNuxtImg: LazyComponent<typeof import("../../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']>
  LazyNuxtPicture: LazyComponent<typeof import("../../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']>
  LazyColorScheme: LazyComponent<typeof import("../../../../../node_modules/.pnpm/@nuxtjs+color-mode@4.0.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7__qejtbzx7zqov2smapontjh557a/node_modules/@nuxtjs/color-mode/dist/runtime/component.vue")['default']>
  LazyIcon: LazyComponent<typeof import("../../../../../node_modules/.pnpm/@nuxt+icon@2.5.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7_unplugin_vu4moeqgoygwl2m3zwgm6j6ydq/node_modules/@nuxt/icon/dist/runtime/components/index")['default']>
  LazyNuxtLinkLocale: LazyComponent<typeof import("../../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']>
  LazySwitchLocalePathLink: LazyComponent<typeof import("../../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']>
  /**
   * Lazy-loaded version of `<NuxtPage>`.
   *
   * Renders the current page from the `pages/` directory.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
   */
  LazyNuxtPage: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Body']>
  /**
   * Lazy-loaded version of `<NuxtIsland>`.
   *
   * Renders a non-interactive server component without shipping client-side JavaScript.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
   */
  LazyNuxtIsland: LazyComponent<typeof import("../../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

declare module '#app' {
  interface NuxtAppLiterals {
    componentName: "Icon" | "LazyIcon" | (string & {})
  }
}

export {}
