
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


export const ThemeComponent: typeof import("../app/components/ThemeComponent.vue")['default']
export const AboutHero: typeof import("../app/components/about/AboutHero.vue")['default']
export const AboutItemTitle: typeof import("../app/components/about/AboutItemTitle.vue")['default']
export const AboutContactCards: typeof import("../app/components/about/ContactCards.vue")['default']
export const AboutDonateCard: typeof import("../app/components/about/DonateCard.vue")['default']
export const AboutProfileContent: typeof import("../app/components/about/ProfileContent.vue")['default']
export const AboutSiteInfo: typeof import("../app/components/about/SiteInfo.vue")['default']
export const AdminAboutItemFields: typeof import("../app/components/admin/AboutItemFields.vue")['default']
export const AdminAboutSettingsFields: typeof import("../app/components/admin/AboutSettingsFields.vue")['default']
export const AdminAboutSupportFields: typeof import("../app/components/admin/AboutSupportFields.vue")['default']
export const AdminActionBar: typeof import("../app/components/admin/ActionBar.vue")['default']
export const AdminActiveSessions: typeof import("../app/components/admin/ActiveSessions.vue")['default']
export const AdminAlbumForm: typeof import("../app/components/admin/AlbumForm.vue")['default']
export const AdminAlbumPhotoManager: typeof import("../app/components/admin/AlbumPhotoManager.vue")['default']
export const AdminAuditLog: typeof import("../app/components/admin/AuditLog.vue")['default']
export const AdminBackLink: typeof import("../app/components/admin/BackLink.vue")['default']
export const AdminBatchBar: typeof import("../app/components/admin/BatchBar.vue")['default']
export const AdminCollectionActions: typeof import("../app/components/admin/CollectionActions.vue")['default']
export const AdminCollectionItem: typeof import("../app/components/admin/CollectionItem.vue")['default']
export const AdminCollectionPagination: typeof import("../app/components/admin/CollectionPagination.vue")['default']
export const AdminCommandPalette: typeof import("../app/components/admin/CommandPalette.vue")['default']
export const AdminCommandPaletteTrigger: typeof import("../app/components/admin/CommandPaletteTrigger.vue")['default']
export const AdminCommentContext: typeof import("../app/components/admin/CommentContext.vue")['default']
export const AdminCommentFilters: typeof import("../app/components/admin/CommentFilters.vue")['default']
export const AdminCommentItem: typeof import("../app/components/admin/CommentItem.vue")['default']
export const AdminCommentPolicy: typeof import("../app/components/admin/CommentPolicy.vue")['default']
export const AdminCommentReplyForm: typeof import("../app/components/admin/CommentReplyForm.vue")['default']
export const AdminContentRelations: typeof import("../app/components/admin/ContentRelations.vue")['default']
export const AdminEmptyState: typeof import("../app/components/admin/EmptyState.vue")['default']
export const AdminFilterBar: typeof import("../app/components/admin/FilterBar.vue")['default']
export const AdminFlashCommentItem: typeof import("../app/components/admin/FlashCommentItem.vue")['default']
export const AdminGalleryForm: typeof import("../app/components/admin/GalleryForm.vue")['default']
export const AdminGalleryFormImage: typeof import("../app/components/admin/GalleryFormImage.vue")['default']
export const AdminGalleryFormNotices: typeof import("../app/components/admin/GalleryFormNotices.vue")['default']
export const AdminGalleryRecoveryDetails: typeof import("../app/components/admin/GalleryRecoveryDetails.vue")['default']
export const AdminGuestbookFilters: typeof import("../app/components/admin/GuestbookFilters.vue")['default']
export const AdminGuestbookItem: typeof import("../app/components/admin/GuestbookItem.vue")['default']
export const AdminLinkApplicationItem: typeof import("../app/components/admin/LinkApplicationItem.vue")['default']
export const AdminLinkEditorForm: typeof import("../app/components/admin/LinkEditorForm.vue")['default']
export const AdminLinkRecoveryDetails: typeof import("../app/components/admin/LinkRecoveryDetails.vue")['default']
export const AdminListSkeleton: typeof import("../app/components/admin/ListSkeleton.vue")['default']
export const AdminMaintenanceDiagnostics: typeof import("../app/components/admin/MaintenanceDiagnostics.vue")['default']
export const AdminMaintenanceExport: typeof import("../app/components/admin/MaintenanceExport.vue")['default']
export const AdminMaintenanceFullBackup: typeof import("../app/components/admin/MaintenanceFullBackup.vue")['default']
export const AdminMaintenanceImportForm: typeof import("../app/components/admin/MaintenanceImportForm.vue")['default']
export const AdminMaintenanceImportJob: typeof import("../app/components/admin/MaintenanceImportJob.vue")['default']
export const AdminMaintenanceImportPlan: typeof import("../app/components/admin/MaintenanceImportPlan.vue")['default']
export const AdminMaintenanceImportResult: typeof import("../app/components/admin/MaintenanceImportResult.vue")['default']
export const AdminMaintenanceRecentImports: typeof import("../app/components/admin/MaintenanceRecentImports.vue")['default']
export const AdminMediaLibrary: typeof import("../app/components/admin/MediaLibrary.vue")['default']
export const AdminMediaLibraryBatchBar: typeof import("../app/components/admin/MediaLibraryBatchBar.vue")['default']
export const AdminMediaLibraryCard: typeof import("../app/components/admin/MediaLibraryCard.vue")['default']
export const AdminMediaLibraryFilters: typeof import("../app/components/admin/MediaLibraryFilters.vue")['default']
export const AdminMediaLibraryReferences: typeof import("../app/components/admin/MediaLibraryReferences.vue")['default']
export const AdminMediaLibraryResults: typeof import("../app/components/admin/MediaLibraryResults.vue")['default']
export const AdminMediaLibraryUpload: typeof import("../app/components/admin/MediaLibraryUpload.vue")['default']
export const AdminMediaPicker: typeof import("../app/components/admin/MediaPicker.vue")['default']
export const AdminMediaWorkspace: typeof import("../app/components/admin/MediaWorkspace.vue")['default']
export const AdminModerationItem: typeof import("../app/components/admin/ModerationItem.vue")['default']
export const AdminModerationPagination: typeof import("../app/components/admin/ModerationPagination.vue")['default']
export const AdminMomentCommentItem: typeof import("../app/components/admin/MomentCommentItem.vue")['default']
export const AdminMomentForm: typeof import("../app/components/admin/MomentForm.vue")['default']
export const AdminMomentFormImages: typeof import("../app/components/admin/MomentFormImages.vue")['default']
export const AdminMomentFormLinkFields: typeof import("../app/components/admin/MomentFormLinkFields.vue")['default']
export const AdminMomentFormNotices: typeof import("../app/components/admin/MomentFormNotices.vue")['default']
export const AdminMomentListFilters: typeof import("../app/components/admin/MomentListFilters.vue")['default']
export const AdminMomentListItem: typeof import("../app/components/admin/MomentListItem.vue")['default']
export const AdminMoreMenu: typeof import("../app/components/admin/MoreMenu.vue")['default']
export const AdminNavigation: typeof import("../app/components/admin/Navigation.vue")['default']
export const AdminNotificationDetail: typeof import("../app/components/admin/NotificationDetail.vue")['default']
export const AdminNotificationItem: typeof import("../app/components/admin/NotificationItem.vue")['default']
export const AdminNotificationToolbar: typeof import("../app/components/admin/NotificationToolbar.vue")['default']
export const AdminOperationTask: typeof import("../app/components/admin/OperationTask.vue")['default']
export const AdminOperationsSummary: typeof import("../app/components/admin/OperationsSummary.vue")['default']
export const AdminOverviewDrafts: typeof import("../app/components/admin/OverviewDrafts.vue")['default']
export const AdminOverviewMetrics: typeof import("../app/components/admin/OverviewMetrics.vue")['default']
export const AdminOverviewRecent: typeof import("../app/components/admin/OverviewRecent.vue")['default']
export const AdminOverviewTasks: typeof import("../app/components/admin/OverviewTasks.vue")['default']
export const AdminPageHeader: typeof import("../app/components/admin/PageHeader.vue")['default']
export const AdminPostBatch: typeof import("../app/components/admin/PostBatch.vue")['default']
export const AdminPostBatchHistory: typeof import("../app/components/admin/PostBatchHistory.vue")['default']
export const AdminPostConflict: typeof import("../app/components/admin/PostConflict.vue")['default']
export const AdminPostEditor: typeof import("../app/components/admin/PostEditor.vue")['default']
export const AdminPostEditorCover: typeof import("../app/components/admin/PostEditorCover.vue")['default']
export const AdminPostEditorReading: typeof import("../app/components/admin/PostEditorReading.vue")['default']
export const AdminPostEditorSeo: typeof import("../app/components/admin/PostEditorSeo.vue")['default']
export const AdminPostHistory: typeof import("../app/components/admin/PostHistory.vue")['default']
export const AdminPostListBatchBar: typeof import("../app/components/admin/PostListBatchBar.vue")['default']
export const AdminPostListFilters: typeof import("../app/components/admin/PostListFilters.vue")['default']
export const AdminPostListPagination: typeof import("../app/components/admin/PostListPagination.vue")['default']
export const AdminPostListTable: typeof import("../app/components/admin/PostListTable.vue")['default']
export const AdminPostOutline: typeof import("../app/components/admin/PostOutline.vue")['default']
export const AdminPostPreviewLink: typeof import("../app/components/admin/PostPreviewLink.vue")['default']
export const AdminPostPublishDialog: typeof import("../app/components/admin/PostPublishDialog.vue")['default']
export const AdminPostWorkspace: typeof import("../app/components/admin/PostWorkspace.vue")['default']
export const AdminPresenceSettings: typeof import("../app/components/admin/PresenceSettings.vue")['default']
export const AdminProjectForm: typeof import("../app/components/admin/ProjectForm.vue")['default']
export const AdminProjectFormCover: typeof import("../app/components/admin/ProjectFormCover.vue")['default']
export const AdminProjectFormLinks: typeof import("../app/components/admin/ProjectFormLinks.vue")['default']
export const AdminProjectFormNotices: typeof import("../app/components/admin/ProjectFormNotices.vue")['default']
export const AdminProjectFormTags: typeof import("../app/components/admin/ProjectFormTags.vue")['default']
export const AdminProjectRecoveryDetails: typeof import("../app/components/admin/ProjectRecoveryDetails.vue")['default']
export const AdminReleaseBadge: typeof import("../app/components/admin/ReleaseBadge.vue")['default']
export const AdminReleaseList: typeof import("../app/components/admin/ReleaseList.vue")['default']
export const AdminShellSidebar: typeof import("../app/components/admin/ShellSidebar.vue")['default']
export const AdminShellTabBar: typeof import("../app/components/admin/ShellTabBar.vue")['default']
export const AdminSiteHistory: typeof import("../app/components/admin/SiteHistory.vue")['default']
export const AdminSiteNavFooterInfo: typeof import("../app/components/admin/SiteNavFooterInfo.vue")['default']
export const AdminSiteNavFooterLinks: typeof import("../app/components/admin/SiteNavFooterLinks.vue")['default']
export const AdminSiteNavNavigationList: typeof import("../app/components/admin/SiteNavNavigationList.vue")['default']
export const AdminSiteNavQuotes: typeof import("../app/components/admin/SiteNavQuotes.vue")['default']
export const AdminSiteNavRowActions: typeof import("../app/components/admin/SiteNavRowActions.vue")['default']
export const AdminSiteNavigationFields: typeof import("../app/components/admin/SiteNavigationFields.vue")['default']
export const AdminSiteProfileFields: typeof import("../app/components/admin/SiteProfileFields.vue")['default']
export const AdminSiteSeoFields: typeof import("../app/components/admin/SiteSeoFields.vue")['default']
export const AdminSiteSettingsPreview: typeof import("../app/components/admin/SiteSettingsPreview.vue")['default']
export const AdminSiteSocialFields: typeof import("../app/components/admin/SiteSocialFields.vue")['default']
export const AdminStatusBadge: typeof import("../app/components/admin/StatusBadge.vue")['default']
export const AdminTaxonomyEditor: typeof import("../app/components/admin/TaxonomyEditor.vue")['default']
export const AdminTaxonomyGroup: typeof import("../app/components/admin/TaxonomyGroup.vue")['default']
export const AdminTaxonomyRow: typeof import("../app/components/admin/TaxonomyRow.vue")['default']
export const AdminTrafficMap: typeof import("../app/components/admin/TrafficMap.client.vue")['default']
export const AdminTrafficRanking: typeof import("../app/components/admin/TrafficRanking.vue")['default']
export const AdminTrafficRecentVisits: typeof import("../app/components/admin/TrafficRecentVisits.vue")['default']
export const AdminTrendBars: typeof import("../app/components/admin/TrendBars.vue")['default']
export const AlbumCard: typeof import("../app/components/album/AlbumCard.vue")['default']
export const AlbumGrid: typeof import("../app/components/album/AlbumGrid.vue")['default']
export const AlbumLightBox: typeof import("../app/components/album/AlbumLightBox.vue")['default']
export const AlbumPhotoGrid: typeof import("../app/components/album/AlbumPhotoGrid.vue")['default']
export const ArticleArchiveItem: typeof import("../app/components/article/ArchiveItem.vue")['default']
export const ArticleArchiveStats: typeof import("../app/components/article/ArchiveStats.vue")['default']
export const ArticleArchiveTimeline: typeof import("../app/components/article/ArchiveTimeline.vue")['default']
export const ArticleContent: typeof import("../app/components/article/ArticleContent.vue")['default']
export const ArticleNav: typeof import("../app/components/article/ArticleNav.vue")['default']
export const ArticleReaders: typeof import("../app/components/article/ArticleReaders.vue")['default']
export const ArticleStatsBar: typeof import("../app/components/article/ArticleStatsBar.vue")['default']
export const ArticleCodeCopyButton: typeof import("../app/components/article/CodeCopyButton.vue")['default']
export const ArticleCommentBubble: typeof import("../app/components/article/CommentBubble.vue")['default']
export const ArticleCommentSection: typeof import("../app/components/article/CommentSection.vue")['default']
export const ArticleHeadingAnchorButton: typeof import("../app/components/article/HeadingAnchorButton.vue")['default']
export const ArticleImageLightbox: typeof import("../app/components/article/ImageLightbox.vue")['default']
export const ArticleMarkdown: typeof import("../app/components/article/Markdown.vue")['default']
export const ArticleReadingResume: typeof import("../app/components/article/ReadingResume.vue")['default']
export const ArticleRelatedPosts: typeof import("../app/components/article/RelatedPosts.vue")['default']
export const ArticleStickyHeader: typeof import("../app/components/article/StickyHeader.vue")['default']
export const ArticleTableOfContents: typeof import("../app/components/article/TableOfContents.vue")['default']
export const AuthForgotForm: typeof import("../app/components/auth/AuthForgotForm.vue")['default']
export const AuthLoginForm: typeof import("../app/components/auth/AuthLoginForm.vue")['default']
export const AuthModal: typeof import("../app/components/auth/AuthModal.vue")['default']
export const AuthPanel: typeof import("../app/components/auth/AuthPanel.vue")['default']
export const AuthRegisterForm: typeof import("../app/components/auth/AuthRegisterForm.vue")['default']
export const BlogAppearanceEntry: typeof import("../app/components/blog/AppearanceEntry.vue")['default']
export const BlogPostCard: typeof import("../app/components/blog/PostCard.vue")['default']
export const BlogPostCardList: typeof import("../app/components/blog/PostCardList.vue")['default']
export const BlogPostCardMeta: typeof import("../app/components/blog/PostCardMeta.vue")['default']
export const BlogPostDisplayModeToggle: typeof import("../app/components/blog/PostDisplayModeToggle.vue")['default']
export const BlogPostPaginationBar: typeof import("../app/components/blog/PostPaginationBar.vue")['default']
export const BlogPostTabs: typeof import("../app/components/blog/PostTabs.vue")['default']
export const BlogPostTaxonomyPage: typeof import("../app/components/blog/PostTaxonomyPage.vue")['default']
export const BlogRecentPosts: typeof import("../app/components/blog/RecentPosts.vue")['default']
export const BlogRssSubscribeLinks: typeof import("../app/components/blog/RssSubscribeLinks.vue")['default']
export const BlogRssSubscribeModal: typeof import("../app/components/blog/RssSubscribeModal.vue")['default']
export const BlogSetupWatermark: typeof import("../app/components/blog/SetupWatermark.vue")['default']
export const BlogSubscribeCard: typeof import("../app/components/blog/SubscribeCard.vue")['default']
export const BlogThemeSwitcher: typeof import("../app/components/blog/ThemeSwitcher.vue")['default']
export const CommonAppLoadingScreen: typeof import("../app/components/common/AppLoadingScreen.vue")['default']
export const CommonAppLoadingTopBar: typeof import("../app/components/common/AppLoadingTopBar.vue")['default']
export const CommonAppearanceDrawer: typeof import("../app/components/common/AppearanceDrawer.vue")['default']
export const CommonBaseCard: typeof import("../app/components/common/BaseCard.vue")['default']
export const CommonCodeBlock: typeof import("../app/components/common/CodeBlock.vue")['default']
export const CommonContentImage: typeof import("../app/components/common/ContentImage.vue")['default']
export const CommonContextDrawer: typeof import("../app/components/common/ContextDrawer.vue")['default']
export const CommonCustomScrollbar: typeof import("../app/components/common/CustomScrollbar.vue")['default']
export const CommonDatePicker: typeof import("../app/components/common/DatePicker.vue")['default']
export const CommonDatePickerPanel: typeof import("../app/components/common/DatePickerPanel.vue")['default']
export const CommonGuestIdentityForm: typeof import("../app/components/common/GuestIdentityForm.vue")['default']
export const CommonGuestIdentityModal: typeof import("../app/components/common/GuestIdentityModal.vue")['default']
export const CommonImageFailure: typeof import("../app/components/common/ImageFailure.vue")['default']
export const CommonImageFrame: typeof import("../app/components/common/ImageFrame.vue")['default']
export const CommonKeyboardShortcutsHelp: typeof import("../app/components/common/KeyboardShortcutsHelp.vue")['default']
export const CommonLiveOnlineBadge: typeof import("../app/components/common/LiveOnlineBadge.vue")['default']
export const CommonMarkdownImages: typeof import("../app/components/common/MarkdownImages.vue")['default']
export const CommonPageFrame: typeof import("../app/components/common/PageFrame.vue")['default']
export const CommonPageHeader: typeof import("../app/components/common/PageHeader.vue")['default']
export const CommonReadingProgress: typeof import("../app/components/common/ReadingProgress.vue")['default']
export const CommonRelatedContent: typeof import("../app/components/common/RelatedContent.vue")['default']
export const CommonRequestFeedback: typeof import("../app/components/common/RequestFeedback.vue")['default']
export const CommonSearchBox: typeof import("../app/components/common/SearchBox.vue")['default']
export const CommonSearchHighlight: typeof import("../app/components/common/SearchHighlight.vue")['default']
export const CommonSearchModal: typeof import("../app/components/common/SearchModal.vue")['default']
export const CommonShareButtons: typeof import("../app/components/common/ShareButtons.vue")['default']
export const CommonSiteAnnouncement: typeof import("../app/components/common/SiteAnnouncement.vue")['default']
export const CommonStateBlock: typeof import("../app/components/common/StateBlock.vue")['default']
export const CommonSubmissionTrap: typeof import("../app/components/common/SubmissionTrap.vue")['default']
export const CommonThemeLoadError: typeof import("../app/components/common/ThemeLoadError.vue")['default']
export const CommonThemeSidebarPortal: typeof import("../app/components/common/ThemeSidebarPortal.vue")['default']
export const CommonToastContainer: typeof import("../app/components/common/ToastContainer.vue")['default']
export const CommonTooltip: typeof import("../app/components/common/Tooltip.vue")['default']
export const CommonAppearanceAnimationSection: typeof import("../app/components/common/appearance/AppearanceAnimationSection.vue")['default']
export const CommonAppearanceColorModeSection: typeof import("../app/components/common/appearance/AppearanceColorModeSection.vue")['default']
export const CommonAppearanceThemeSection: typeof import("../app/components/common/appearance/AppearanceThemeSection.vue")['default']
export const CommonScrollbarBackToTop: typeof import("../app/components/common/scrollbar/ScrollbarBackToTop.vue")['default']
export const CommonScrollbarTrack: typeof import("../app/components/common/scrollbar/ScrollbarTrack.vue")['default']
export const CommonSearchModalGroup: typeof import("../app/components/common/search/SearchModalGroup.vue")['default']
export const CommonSearchModalHint: typeof import("../app/components/common/search/SearchModalHint.vue")['default']
export const DevDebugPanel: typeof import("../app/components/dev/DevDebugPanel.vue")['default']
export const DevPreviewBadge: typeof import("../app/components/dev/DevPreviewBadge.vue")['default']
export const DevDebugAuthSection: typeof import("../app/components/dev/debug/DevDebugAuthSection.vue")['default']
export const DevDebugEnvSection: typeof import("../app/components/dev/debug/DevDebugEnvSection.vue")['default']
export const DevDebugFab: typeof import("../app/components/dev/debug/DevDebugFab.vue")['default']
export const DevDebugHeader: typeof import("../app/components/dev/debug/DevDebugHeader.vue")['default']
export const DevDebugPreviewSection: typeof import("../app/components/dev/debug/DevDebugPreviewSection.vue")['default']
export const DevDebugRouteSection: typeof import("../app/components/dev/debug/DevDebugRouteSection.vue")['default']
export const DevDebugViewportSection: typeof import("../app/components/dev/debug/DevDebugViewportSection.vue")['default']
export const FlashAISearchModal: typeof import("../app/components/flash/FlashAISearchModal.vue")['default']
export const FlashDetailNav: typeof import("../app/components/flash/FlashDetailNav.vue")['default']
export const FlashEditor: typeof import("../app/components/flash/FlashEditor.vue")['default']
export const FlashEditorHeader: typeof import("../app/components/flash/FlashEditorHeader.vue")['default']
export const FlashEditorImages: typeof import("../app/components/flash/FlashEditorImages.vue")['default']
export const FlashEditorToolbar: typeof import("../app/components/flash/FlashEditorToolbar.vue")['default']
export const FlashImageGrid: typeof import("../app/components/flash/FlashImageGrid.vue")['default']
export const FlashImageLightBox: typeof import("../app/components/flash/FlashImageLightBox.vue")['default']
export const FlashNoteCard: typeof import("../app/components/flash/FlashNoteCard.vue")['default']
export const FlashNoteCardComments: typeof import("../app/components/flash/FlashNoteCardComments.vue")['default']
export const FlashNoteCardFooter: typeof import("../app/components/flash/FlashNoteCardFooter.vue")['default']
export const FlashNoteList: typeof import("../app/components/flash/FlashNoteList.vue")['default']
export const FlashPageFilters: typeof import("../app/components/flash/FlashPageFilters.vue")['default']
export const FlashPageHeader: typeof import("../app/components/flash/FlashPageHeader.vue")['default']
export const FlashPageSidebar: typeof import("../app/components/flash/FlashPageSidebar.vue")['default']
export const GalleryFilter: typeof import("../app/components/gallery/GalleryFilter.vue")['default']
export const GalleryGrid: typeof import("../app/components/gallery/GalleryGrid.vue")['default']
export const GalleryItem: typeof import("../app/components/gallery/GalleryItem.vue")['default']
export const GalleryStats: typeof import("../app/components/gallery/GalleryStats.vue")['default']
export const GalleryGearCard: typeof import("../app/components/gallery/GearCard.vue")['default']
export const GalleryLightBox: typeof import("../app/components/gallery/LightBox.vue")['default']
export const GuestbookActiveMembers: typeof import("../app/components/guestbook/ActiveMembers.vue")['default']
export const GuestbookChatRules: typeof import("../app/components/guestbook/ChatRules.vue")['default']
export const GuestbookChatStats: typeof import("../app/components/guestbook/ChatStats.vue")['default']
export const GuestbookEmptyState: typeof import("../app/components/guestbook/EmptyState.vue")['default']
export const GuestbookComposer: typeof import("../app/components/guestbook/GuestbookComposer.vue")['default']
export const GuestbookFeedFeedback: typeof import("../app/components/guestbook/GuestbookFeedFeedback.vue")['default']
export const GuestbookHeader: typeof import("../app/components/guestbook/GuestbookHeader.vue")['default']
export const GuestbookHistoryLoader: typeof import("../app/components/guestbook/GuestbookHistoryLoader.vue")['default']
export const GuestbookNavPills: typeof import("../app/components/guestbook/GuestbookNavPills.vue")['default']
export const GuestbookOverlays: typeof import("../app/components/guestbook/GuestbookOverlays.vue")['default']
export const GuestbookMessageBubble: typeof import("../app/components/guestbook/MessageBubble.vue")['default']
export const GuestbookMessageBubbleActions: typeof import("../app/components/guestbook/MessageBubbleActions.vue")['default']
export const GuestbookMessageBubbleAvatar: typeof import("../app/components/guestbook/MessageBubbleAvatar.vue")['default']
export const GuestbookMessageBubbleExtras: typeof import("../app/components/guestbook/MessageBubbleExtras.vue")['default']
export const GuestbookMessageBubbleMeta: typeof import("../app/components/guestbook/MessageBubbleMeta.vue")['default']
export const GuestbookMessageBubbleReply: typeof import("../app/components/guestbook/MessageBubbleReply.vue")['default']
export const GuestbookMessageInput: typeof import("../app/components/guestbook/MessageInput.vue")['default']
export const GuestbookMessageInputFooter: typeof import("../app/components/guestbook/MessageInputFooter.vue")['default']
export const GuestbookMessageInputReplyBar: typeof import("../app/components/guestbook/MessageInputReplyBar.vue")['default']
export const GuestbookMessageList: typeof import("../app/components/guestbook/MessageList.vue")['default']
export const GuestbookMessageSkeleton: typeof import("../app/components/guestbook/MessageSkeleton.vue")['default']
export const GuestbookOverview: typeof import("../app/components/guestbook/Overview.vue")['default']
export const GuestbookPinnedMessage: typeof import("../app/components/guestbook/PinnedMessage.vue")['default']
export const LayoutLocaleSwitch: typeof import("../app/components/layout/LocaleSwitch.vue")['default']
export const LayoutMobileNav: typeof import("../app/components/layout/MobileNav.vue")['default']
export const LayoutSkipLinks: typeof import("../app/components/layout/SkipLinks.vue")['default']
export const LayoutStatusFooter: typeof import("../app/components/layout/StatusFooter.vue")['default']
export const LinkApplicationForm: typeof import("../app/components/link/LinkApplicationForm.vue")['default']
export const LinkCard: typeof import("../app/components/link/LinkCard.vue")['default']
export const LinkForm: typeof import("../app/components/link/LinkForm.vue")['default']
export const LinkGrid: typeof import("../app/components/link/LinkGrid.vue")['default']
export const LinkPagination: typeof import("../app/components/link/LinkPagination.vue")['default']
export const LinkRules: typeof import("../app/components/link/LinkRules.vue")['default']
export const LinkSidebarContent: typeof import("../app/components/link/LinkSidebarContent.vue")['default']
export const LinkStats: typeof import("../app/components/link/LinkStats.vue")['default']
export const LinkToolbar: typeof import("../app/components/link/LinkToolbar.vue")['default']
export const LinkSiteInfoCard: typeof import("../app/components/link/SiteInfoCard.vue")['default']
export const MomentInfoDrawer: typeof import("../app/components/moment/InfoDrawer.vue")['default']
export const MomentInteractionDialogs: typeof import("../app/components/moment/InteractionDialogs.vue")['default']
export const MomentArticleCard: typeof import("../app/components/moment/MomentArticleCard.vue")['default']
export const MomentCard: typeof import("../app/components/moment/MomentCard.vue")['default']
export const MomentCardFooter: typeof import("../app/components/moment/MomentCardFooter.vue")['default']
export const MomentCardImages: typeof import("../app/components/moment/MomentCardImages.vue")['default']
export const MomentCommentReplyBar: typeof import("../app/components/moment/MomentCommentReplyBar.vue")['default']
export const MomentCommentSection: typeof import("../app/components/moment/MomentCommentSection.vue")['default']
export const MomentDetailNav: typeof import("../app/components/moment/MomentDetailNav.vue")['default']
export const MomentFilterSummary: typeof import("../app/components/moment/MomentFilterSummary.vue")['default']
export const MomentLightBox: typeof import("../app/components/moment/MomentLightBox.vue")['default']
export const MomentLinkCard: typeof import("../app/components/moment/MomentLinkCard.vue")['default']
export const MomentList: typeof import("../app/components/moment/MomentList.vue")['default']
export const MomentReactions: typeof import("../app/components/moment/MomentReactions.vue")['default']
export const MomentUserPopover: typeof import("../app/components/moment/MomentUserPopover.vue")['default']
export const ProjectCard: typeof import("../app/components/project/ProjectCard.vue")['default']
export const ProjectFocusSection: typeof import("../app/components/project/ProjectFocusSection.vue")['default']
export const ProjectGrid: typeof import("../app/components/project/ProjectGrid.vue")['default']
export const ProjectSidebarContent: typeof import("../app/components/project/ProjectSidebarContent.vue")['default']
export const ProjectStats: typeof import("../app/components/project/ProjectStats.vue")['default']
export const ProjectTechStackCard: typeof import("../app/components/project/TechStackCard.vue")['default']
export const PromptCard: typeof import("../app/components/prompt/Card.vue")['default']
export const PromptDetail: typeof import("../app/components/prompt/Detail.vue")['default']
export const PromptDetailBody: typeof import("../app/components/prompt/DetailBody.vue")['default']
export const PromptDetailToolbar: typeof import("../app/components/prompt/DetailToolbar.vue")['default']
export const PromptEditor: typeof import("../app/components/prompt/Editor.vue")['default']
export const PromptEditorComparison: typeof import("../app/components/prompt/EditorComparison.vue")['default']
export const PromptEditorFields: typeof import("../app/components/prompt/EditorFields.vue")['default']
export const PromptEditorFooter: typeof import("../app/components/prompt/EditorFooter.vue")['default']
export const PromptEditorVisual: typeof import("../app/components/prompt/EditorVisual.vue")['default']
export const PromptGrid: typeof import("../app/components/prompt/Grid.vue")['default']
export const PromptAuthBanner: typeof import("../app/components/prompt/PromptAuthBanner.vue")['default']
export const PromptFeedState: typeof import("../app/components/prompt/PromptFeedState.vue")['default']
export const PromptIntro: typeof import("../app/components/prompt/PromptIntro.vue")['default']
export const PromptPagination: typeof import("../app/components/prompt/PromptPagination.vue")['default']
export const PromptToolbar: typeof import("../app/components/prompt/PromptToolbar.vue")['default']
export const SearchPagePagination: typeof import("../app/components/search/PagePagination.vue")['default']
export const SearchPageResultGroup: typeof import("../app/components/search/PageResultGroup.vue")['default']
export const SearchPageResultItem: typeof import("../app/components/search/PageResultItem.vue")['default']
export const SetupAccountStep: typeof import("../app/components/setup/SetupAccountStep.vue")['default']
export const SetupAvatarPicker: typeof import("../app/components/setup/SetupAvatarPicker.vue")['default']
export const SetupProfileStep: typeof import("../app/components/setup/SetupProfileStep.vue")['default']
export const SetupStatusPanel: typeof import("../app/components/setup/SetupStatusPanel.vue")['default']
export const SetupWizardActions: typeof import("../app/components/setup/SetupWizardActions.vue")['default']
export const SidebarCategoryCard: typeof import("../app/components/sidebar/CategoryCard.vue")['default']
export const SidebarFlashCalendarCard: typeof import("../app/components/sidebar/FlashCalendarCard.vue")['default']
export const SidebarFlashTimeCapsuleCard: typeof import("../app/components/sidebar/FlashTimeCapsuleCard.vue")['default']
export const SidebarHeatmapGrid: typeof import("../app/components/sidebar/HeatmapGrid.vue")['default']
export const SidebarMomentAuthorCard: typeof import("../app/components/sidebar/MomentAuthorCard.vue")['default']
export const SidebarMomentCalendarCard: typeof import("../app/components/sidebar/MomentCalendarCard.vue")['default']
export const SidebarMomentInteractionCard: typeof import("../app/components/sidebar/MomentInteractionCard.vue")['default']
export const SidebarMomentLocationCard: typeof import("../app/components/sidebar/MomentLocationCard.vue")['default']
export const SidebarMomentPhotoWallCard: typeof import("../app/components/sidebar/MomentPhotoWallCard.vue")['default']
export const SidebarMomentTimeCapsuleCard: typeof import("../app/components/sidebar/MomentTimeCapsuleCard.vue")['default']
export const SidebarMomentTopicCard: typeof import("../app/components/sidebar/MomentTopicCard.vue")['default']
export const SidebarPostFilters: typeof import("../app/components/sidebar/PostFilters.vue")['default']
export const SidebarReadingHistoryCard: typeof import("../app/components/sidebar/ReadingHistoryCard.vue")['default']
export const SidebarRightSidebar: typeof import("../app/components/sidebar/RightSidebar.vue")['default']
export const SidebarSiteStatsCard: typeof import("../app/components/sidebar/SiteStatsCard.vue")['default']
export const SidebarTagCloudCard: typeof import("../app/components/sidebar/TagCloudCard.vue")['default']
export const SubscriptionAdminSettings: typeof import("../app/components/subscription/AdminSettings.vue")['default']
export const SubscriptionAnnual: typeof import("../app/components/subscription/Annual.vue")['default']
export const SubscriptionCard: typeof import("../app/components/subscription/Card.vue")['default']
export const SubscriptionCardDetailDialog: typeof import("../app/components/subscription/CardDetailDialog.vue")['default']
export const SubscriptionChart: typeof import("../app/components/subscription/Chart.client.vue")['default']
export const SubscriptionEditor: typeof import("../app/components/subscription/Editor.vue")['default']
export const SubscriptionFields: typeof import("../app/components/subscription/Fields.vue")['default']
export const SubscriptionFilters: typeof import("../app/components/subscription/Filters.vue")['default']
export const SubscriptionForecast: typeof import("../app/components/subscription/Forecast.vue")['default']
export const SubscriptionHistory: typeof import("../app/components/subscription/History.vue")['default']
export const SubscriptionPausedPeriodsField: typeof import("../app/components/subscription/PausedPeriodsField.vue")['default']
export const SubscriptionRecovery: typeof import("../app/components/subscription/Recovery.vue")['default']
export const SubscriptionStats: typeof import("../app/components/subscription/Stats.vue")['default']
export const SubscriptionFooter: typeof import("../app/components/subscription/SubscriptionFooter.vue")['default']
export const SubscriptionLocalPanel: typeof import("../app/components/subscription/SubscriptionLocalPanel.vue")['default']
export const SubscriptionSourceNav: typeof import("../app/components/subscription/SubscriptionSourceNav.vue")['default']
export const SubscriptionToolbar: typeof import("../app/components/subscription/SubscriptionToolbar.vue")['default']
export const TabAddBookmarkDialog: typeof import("../app/components/tab/TabAddBookmarkDialog.vue")['default']
export const TabAddCategoryDialog: typeof import("../app/components/tab/TabAddCategoryDialog.vue")['default']
export const TabBookmarkGrid: typeof import("../app/components/tab/TabBookmarkGrid.vue")['default']
export const TabBookmarkItem: typeof import("../app/components/tab/TabBookmarkItem.vue")['default']
export const TabCommandPalette: typeof import("../app/components/tab/TabCommandPalette.vue")['default']
export const TabCommandPaletteItem: typeof import("../app/components/tab/TabCommandPaletteItem.vue")['default']
export const TabCompactTools: typeof import("../app/components/tab/TabCompactTools.vue")['default']
export const TabContextMenu: typeof import("../app/components/tab/TabContextMenu.vue")['default']
export const TabGreetingHeader: typeof import("../app/components/tab/TabGreetingHeader.vue")['default']
export const TabGuestNotice: typeof import("../app/components/tab/TabGuestNotice.vue")['default']
export const TabIconPicker: typeof import("../app/components/tab/TabIconPicker.vue")['default']
export const TabIconPickerUpload: typeof import("../app/components/tab/TabIconPickerUpload.vue")['default']
export const TabImportDialog: typeof import("../app/components/tab/TabImportDialog.vue")['default']
export const TabImportModeOptions: typeof import("../app/components/tab/TabImportModeOptions.vue")['default']
export const TabSearchBar: typeof import("../app/components/tab/TabSearchBar.vue")['default']
export const TabSettingsDrawer: typeof import("../app/components/tab/TabSettingsDrawer.vue")['default']
export const TabSidebarAddCategory: typeof import("../app/components/tab/TabSidebarAddCategory.vue")['default']
export const TabSidebarBottom: typeof import("../app/components/tab/TabSidebarBottom.vue")['default']
export const TabSidebarFloating: typeof import("../app/components/tab/TabSidebarFloating.vue")['default']
export const TabWallpaperLayer: typeof import("../app/components/tab/TabWallpaperLayer.vue")['default']
export const TabSettingsAbout: typeof import("../app/components/tab/settings/TabSettingsAbout.vue")['default']
export const TabSettingsData: typeof import("../app/components/tab/settings/TabSettingsData.vue")['default']
export const TabSettingsIcon: typeof import("../app/components/tab/settings/TabSettingsIcon.vue")['default']
export const TabSettingsLayout: typeof import("../app/components/tab/settings/TabSettingsLayout.vue")['default']
export const TabSettingsProfile: typeof import("../app/components/tab/settings/TabSettingsProfile.vue")['default']
export const TabSettingsSearch: typeof import("../app/components/tab/settings/TabSettingsSearch.vue")['default']
export const TabSettingsSidebar: typeof import("../app/components/tab/settings/TabSettingsSidebar.vue")['default']
export const TabSettingsTheme: typeof import("../app/components/tab/settings/TabSettingsTheme.vue")['default']
export const TabSettingsTime: typeof import("../app/components/tab/settings/TabSettingsTime.vue")['default']
export const ThemeDefaultPostCard: typeof import("../app/components/theme/DefaultPostCard.vue")['default']
export const ThemeDefaultStatusFooter: typeof import("../app/components/theme/DefaultStatusFooter.vue")['default']
/**
 * Displays the welcome screen used by new Nuxt projects.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
 */
export const NuxtWelcome: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/welcome.vue")['default']
/**
 * Renders the selected layout around pages or error content.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
 */
export const NuxtLayout: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
/**
 * Catches client-side errors from its default slot and renders an error slot.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
 */
export const NuxtErrorBoundary: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
/**
 * Renders its default slot only on the client, with an optional server fallback.
 *
 * @see https://nuxt.com/docs/4.x/api/components/client-only
 */
export const ClientOnly: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/client-only")['default']
/**
 * Renders its content only during development.
 *
 * @see https://nuxt.com/docs/4.x/api/components/dev-only
 */
export const DevOnly: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/server-placeholder")['default']
/**
 * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
 */
export const NuxtLink: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-link")['default']
/**
 * Displays a progress bar during page navigation.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
 */
export const NuxtLoadingIndicator: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
/**
 * Formats dates and times consistently across server and client using the user's locale.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
 */
export const NuxtTime: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
/**
 * Announces route changes to assistive technologies using the current page title.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
 */
export const NuxtRouteAnnouncer: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
/**
 * Announces dynamic content changes to assistive technologies.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
 */
export const NuxtAnnouncer: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']
export const NuxtImg: typeof import("../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']
export const NuxtPicture: typeof import("../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']
export const ColorScheme: typeof import("../../../../node_modules/.pnpm/@nuxtjs+color-mode@4.0.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7__qejtbzx7zqov2smapontjh557a/node_modules/@nuxtjs/color-mode/dist/runtime/component.vue")['default']
export const Icon: typeof import("../../../../node_modules/.pnpm/@nuxt+icon@2.5.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7_unplugin_vu4moeqgoygwl2m3zwgm6j6ydq/node_modules/@nuxt/icon/dist/runtime/components/index")['default']
export const NuxtLinkLocale: typeof import("../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']
export const SwitchLocalePathLink: typeof import("../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']
/**
 * Renders the current page from the `pages/` directory.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
 */
export const NuxtPage: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Body']
/**
 * Renders a non-interactive server component without shipping client-side JavaScript.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
 */
export const NuxtIsland: typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyThemeComponent: LazyComponent<typeof import("../app/components/ThemeComponent.vue")['default']>
export const LazyAboutHero: LazyComponent<typeof import("../app/components/about/AboutHero.vue")['default']>
export const LazyAboutItemTitle: LazyComponent<typeof import("../app/components/about/AboutItemTitle.vue")['default']>
export const LazyAboutContactCards: LazyComponent<typeof import("../app/components/about/ContactCards.vue")['default']>
export const LazyAboutDonateCard: LazyComponent<typeof import("../app/components/about/DonateCard.vue")['default']>
export const LazyAboutProfileContent: LazyComponent<typeof import("../app/components/about/ProfileContent.vue")['default']>
export const LazyAboutSiteInfo: LazyComponent<typeof import("../app/components/about/SiteInfo.vue")['default']>
export const LazyAdminAboutItemFields: LazyComponent<typeof import("../app/components/admin/AboutItemFields.vue")['default']>
export const LazyAdminAboutSettingsFields: LazyComponent<typeof import("../app/components/admin/AboutSettingsFields.vue")['default']>
export const LazyAdminAboutSupportFields: LazyComponent<typeof import("../app/components/admin/AboutSupportFields.vue")['default']>
export const LazyAdminActionBar: LazyComponent<typeof import("../app/components/admin/ActionBar.vue")['default']>
export const LazyAdminActiveSessions: LazyComponent<typeof import("../app/components/admin/ActiveSessions.vue")['default']>
export const LazyAdminAlbumForm: LazyComponent<typeof import("../app/components/admin/AlbumForm.vue")['default']>
export const LazyAdminAlbumPhotoManager: LazyComponent<typeof import("../app/components/admin/AlbumPhotoManager.vue")['default']>
export const LazyAdminAuditLog: LazyComponent<typeof import("../app/components/admin/AuditLog.vue")['default']>
export const LazyAdminBackLink: LazyComponent<typeof import("../app/components/admin/BackLink.vue")['default']>
export const LazyAdminBatchBar: LazyComponent<typeof import("../app/components/admin/BatchBar.vue")['default']>
export const LazyAdminCollectionActions: LazyComponent<typeof import("../app/components/admin/CollectionActions.vue")['default']>
export const LazyAdminCollectionItem: LazyComponent<typeof import("../app/components/admin/CollectionItem.vue")['default']>
export const LazyAdminCollectionPagination: LazyComponent<typeof import("../app/components/admin/CollectionPagination.vue")['default']>
export const LazyAdminCommandPalette: LazyComponent<typeof import("../app/components/admin/CommandPalette.vue")['default']>
export const LazyAdminCommandPaletteTrigger: LazyComponent<typeof import("../app/components/admin/CommandPaletteTrigger.vue")['default']>
export const LazyAdminCommentContext: LazyComponent<typeof import("../app/components/admin/CommentContext.vue")['default']>
export const LazyAdminCommentFilters: LazyComponent<typeof import("../app/components/admin/CommentFilters.vue")['default']>
export const LazyAdminCommentItem: LazyComponent<typeof import("../app/components/admin/CommentItem.vue")['default']>
export const LazyAdminCommentPolicy: LazyComponent<typeof import("../app/components/admin/CommentPolicy.vue")['default']>
export const LazyAdminCommentReplyForm: LazyComponent<typeof import("../app/components/admin/CommentReplyForm.vue")['default']>
export const LazyAdminContentRelations: LazyComponent<typeof import("../app/components/admin/ContentRelations.vue")['default']>
export const LazyAdminEmptyState: LazyComponent<typeof import("../app/components/admin/EmptyState.vue")['default']>
export const LazyAdminFilterBar: LazyComponent<typeof import("../app/components/admin/FilterBar.vue")['default']>
export const LazyAdminFlashCommentItem: LazyComponent<typeof import("../app/components/admin/FlashCommentItem.vue")['default']>
export const LazyAdminGalleryForm: LazyComponent<typeof import("../app/components/admin/GalleryForm.vue")['default']>
export const LazyAdminGalleryFormImage: LazyComponent<typeof import("../app/components/admin/GalleryFormImage.vue")['default']>
export const LazyAdminGalleryFormNotices: LazyComponent<typeof import("../app/components/admin/GalleryFormNotices.vue")['default']>
export const LazyAdminGalleryRecoveryDetails: LazyComponent<typeof import("../app/components/admin/GalleryRecoveryDetails.vue")['default']>
export const LazyAdminGuestbookFilters: LazyComponent<typeof import("../app/components/admin/GuestbookFilters.vue")['default']>
export const LazyAdminGuestbookItem: LazyComponent<typeof import("../app/components/admin/GuestbookItem.vue")['default']>
export const LazyAdminLinkApplicationItem: LazyComponent<typeof import("../app/components/admin/LinkApplicationItem.vue")['default']>
export const LazyAdminLinkEditorForm: LazyComponent<typeof import("../app/components/admin/LinkEditorForm.vue")['default']>
export const LazyAdminLinkRecoveryDetails: LazyComponent<typeof import("../app/components/admin/LinkRecoveryDetails.vue")['default']>
export const LazyAdminListSkeleton: LazyComponent<typeof import("../app/components/admin/ListSkeleton.vue")['default']>
export const LazyAdminMaintenanceDiagnostics: LazyComponent<typeof import("../app/components/admin/MaintenanceDiagnostics.vue")['default']>
export const LazyAdminMaintenanceExport: LazyComponent<typeof import("../app/components/admin/MaintenanceExport.vue")['default']>
export const LazyAdminMaintenanceFullBackup: LazyComponent<typeof import("../app/components/admin/MaintenanceFullBackup.vue")['default']>
export const LazyAdminMaintenanceImportForm: LazyComponent<typeof import("../app/components/admin/MaintenanceImportForm.vue")['default']>
export const LazyAdminMaintenanceImportJob: LazyComponent<typeof import("../app/components/admin/MaintenanceImportJob.vue")['default']>
export const LazyAdminMaintenanceImportPlan: LazyComponent<typeof import("../app/components/admin/MaintenanceImportPlan.vue")['default']>
export const LazyAdminMaintenanceImportResult: LazyComponent<typeof import("../app/components/admin/MaintenanceImportResult.vue")['default']>
export const LazyAdminMaintenanceRecentImports: LazyComponent<typeof import("../app/components/admin/MaintenanceRecentImports.vue")['default']>
export const LazyAdminMediaLibrary: LazyComponent<typeof import("../app/components/admin/MediaLibrary.vue")['default']>
export const LazyAdminMediaLibraryBatchBar: LazyComponent<typeof import("../app/components/admin/MediaLibraryBatchBar.vue")['default']>
export const LazyAdminMediaLibraryCard: LazyComponent<typeof import("../app/components/admin/MediaLibraryCard.vue")['default']>
export const LazyAdminMediaLibraryFilters: LazyComponent<typeof import("../app/components/admin/MediaLibraryFilters.vue")['default']>
export const LazyAdminMediaLibraryReferences: LazyComponent<typeof import("../app/components/admin/MediaLibraryReferences.vue")['default']>
export const LazyAdminMediaLibraryResults: LazyComponent<typeof import("../app/components/admin/MediaLibraryResults.vue")['default']>
export const LazyAdminMediaLibraryUpload: LazyComponent<typeof import("../app/components/admin/MediaLibraryUpload.vue")['default']>
export const LazyAdminMediaPicker: LazyComponent<typeof import("../app/components/admin/MediaPicker.vue")['default']>
export const LazyAdminMediaWorkspace: LazyComponent<typeof import("../app/components/admin/MediaWorkspace.vue")['default']>
export const LazyAdminModerationItem: LazyComponent<typeof import("../app/components/admin/ModerationItem.vue")['default']>
export const LazyAdminModerationPagination: LazyComponent<typeof import("../app/components/admin/ModerationPagination.vue")['default']>
export const LazyAdminMomentCommentItem: LazyComponent<typeof import("../app/components/admin/MomentCommentItem.vue")['default']>
export const LazyAdminMomentForm: LazyComponent<typeof import("../app/components/admin/MomentForm.vue")['default']>
export const LazyAdminMomentFormImages: LazyComponent<typeof import("../app/components/admin/MomentFormImages.vue")['default']>
export const LazyAdminMomentFormLinkFields: LazyComponent<typeof import("../app/components/admin/MomentFormLinkFields.vue")['default']>
export const LazyAdminMomentFormNotices: LazyComponent<typeof import("../app/components/admin/MomentFormNotices.vue")['default']>
export const LazyAdminMomentListFilters: LazyComponent<typeof import("../app/components/admin/MomentListFilters.vue")['default']>
export const LazyAdminMomentListItem: LazyComponent<typeof import("../app/components/admin/MomentListItem.vue")['default']>
export const LazyAdminMoreMenu: LazyComponent<typeof import("../app/components/admin/MoreMenu.vue")['default']>
export const LazyAdminNavigation: LazyComponent<typeof import("../app/components/admin/Navigation.vue")['default']>
export const LazyAdminNotificationDetail: LazyComponent<typeof import("../app/components/admin/NotificationDetail.vue")['default']>
export const LazyAdminNotificationItem: LazyComponent<typeof import("../app/components/admin/NotificationItem.vue")['default']>
export const LazyAdminNotificationToolbar: LazyComponent<typeof import("../app/components/admin/NotificationToolbar.vue")['default']>
export const LazyAdminOperationTask: LazyComponent<typeof import("../app/components/admin/OperationTask.vue")['default']>
export const LazyAdminOperationsSummary: LazyComponent<typeof import("../app/components/admin/OperationsSummary.vue")['default']>
export const LazyAdminOverviewDrafts: LazyComponent<typeof import("../app/components/admin/OverviewDrafts.vue")['default']>
export const LazyAdminOverviewMetrics: LazyComponent<typeof import("../app/components/admin/OverviewMetrics.vue")['default']>
export const LazyAdminOverviewRecent: LazyComponent<typeof import("../app/components/admin/OverviewRecent.vue")['default']>
export const LazyAdminOverviewTasks: LazyComponent<typeof import("../app/components/admin/OverviewTasks.vue")['default']>
export const LazyAdminPageHeader: LazyComponent<typeof import("../app/components/admin/PageHeader.vue")['default']>
export const LazyAdminPostBatch: LazyComponent<typeof import("../app/components/admin/PostBatch.vue")['default']>
export const LazyAdminPostBatchHistory: LazyComponent<typeof import("../app/components/admin/PostBatchHistory.vue")['default']>
export const LazyAdminPostConflict: LazyComponent<typeof import("../app/components/admin/PostConflict.vue")['default']>
export const LazyAdminPostEditor: LazyComponent<typeof import("../app/components/admin/PostEditor.vue")['default']>
export const LazyAdminPostEditorCover: LazyComponent<typeof import("../app/components/admin/PostEditorCover.vue")['default']>
export const LazyAdminPostEditorReading: LazyComponent<typeof import("../app/components/admin/PostEditorReading.vue")['default']>
export const LazyAdminPostEditorSeo: LazyComponent<typeof import("../app/components/admin/PostEditorSeo.vue")['default']>
export const LazyAdminPostHistory: LazyComponent<typeof import("../app/components/admin/PostHistory.vue")['default']>
export const LazyAdminPostListBatchBar: LazyComponent<typeof import("../app/components/admin/PostListBatchBar.vue")['default']>
export const LazyAdminPostListFilters: LazyComponent<typeof import("../app/components/admin/PostListFilters.vue")['default']>
export const LazyAdminPostListPagination: LazyComponent<typeof import("../app/components/admin/PostListPagination.vue")['default']>
export const LazyAdminPostListTable: LazyComponent<typeof import("../app/components/admin/PostListTable.vue")['default']>
export const LazyAdminPostOutline: LazyComponent<typeof import("../app/components/admin/PostOutline.vue")['default']>
export const LazyAdminPostPreviewLink: LazyComponent<typeof import("../app/components/admin/PostPreviewLink.vue")['default']>
export const LazyAdminPostPublishDialog: LazyComponent<typeof import("../app/components/admin/PostPublishDialog.vue")['default']>
export const LazyAdminPostWorkspace: LazyComponent<typeof import("../app/components/admin/PostWorkspace.vue")['default']>
export const LazyAdminPresenceSettings: LazyComponent<typeof import("../app/components/admin/PresenceSettings.vue")['default']>
export const LazyAdminProjectForm: LazyComponent<typeof import("../app/components/admin/ProjectForm.vue")['default']>
export const LazyAdminProjectFormCover: LazyComponent<typeof import("../app/components/admin/ProjectFormCover.vue")['default']>
export const LazyAdminProjectFormLinks: LazyComponent<typeof import("../app/components/admin/ProjectFormLinks.vue")['default']>
export const LazyAdminProjectFormNotices: LazyComponent<typeof import("../app/components/admin/ProjectFormNotices.vue")['default']>
export const LazyAdminProjectFormTags: LazyComponent<typeof import("../app/components/admin/ProjectFormTags.vue")['default']>
export const LazyAdminProjectRecoveryDetails: LazyComponent<typeof import("../app/components/admin/ProjectRecoveryDetails.vue")['default']>
export const LazyAdminReleaseBadge: LazyComponent<typeof import("../app/components/admin/ReleaseBadge.vue")['default']>
export const LazyAdminReleaseList: LazyComponent<typeof import("../app/components/admin/ReleaseList.vue")['default']>
export const LazyAdminShellSidebar: LazyComponent<typeof import("../app/components/admin/ShellSidebar.vue")['default']>
export const LazyAdminShellTabBar: LazyComponent<typeof import("../app/components/admin/ShellTabBar.vue")['default']>
export const LazyAdminSiteHistory: LazyComponent<typeof import("../app/components/admin/SiteHistory.vue")['default']>
export const LazyAdminSiteNavFooterInfo: LazyComponent<typeof import("../app/components/admin/SiteNavFooterInfo.vue")['default']>
export const LazyAdminSiteNavFooterLinks: LazyComponent<typeof import("../app/components/admin/SiteNavFooterLinks.vue")['default']>
export const LazyAdminSiteNavNavigationList: LazyComponent<typeof import("../app/components/admin/SiteNavNavigationList.vue")['default']>
export const LazyAdminSiteNavQuotes: LazyComponent<typeof import("../app/components/admin/SiteNavQuotes.vue")['default']>
export const LazyAdminSiteNavRowActions: LazyComponent<typeof import("../app/components/admin/SiteNavRowActions.vue")['default']>
export const LazyAdminSiteNavigationFields: LazyComponent<typeof import("../app/components/admin/SiteNavigationFields.vue")['default']>
export const LazyAdminSiteProfileFields: LazyComponent<typeof import("../app/components/admin/SiteProfileFields.vue")['default']>
export const LazyAdminSiteSeoFields: LazyComponent<typeof import("../app/components/admin/SiteSeoFields.vue")['default']>
export const LazyAdminSiteSettingsPreview: LazyComponent<typeof import("../app/components/admin/SiteSettingsPreview.vue")['default']>
export const LazyAdminSiteSocialFields: LazyComponent<typeof import("../app/components/admin/SiteSocialFields.vue")['default']>
export const LazyAdminStatusBadge: LazyComponent<typeof import("../app/components/admin/StatusBadge.vue")['default']>
export const LazyAdminTaxonomyEditor: LazyComponent<typeof import("../app/components/admin/TaxonomyEditor.vue")['default']>
export const LazyAdminTaxonomyGroup: LazyComponent<typeof import("../app/components/admin/TaxonomyGroup.vue")['default']>
export const LazyAdminTaxonomyRow: LazyComponent<typeof import("../app/components/admin/TaxonomyRow.vue")['default']>
export const LazyAdminTrafficMap: LazyComponent<typeof import("../app/components/admin/TrafficMap.client.vue")['default']>
export const LazyAdminTrafficRanking: LazyComponent<typeof import("../app/components/admin/TrafficRanking.vue")['default']>
export const LazyAdminTrafficRecentVisits: LazyComponent<typeof import("../app/components/admin/TrafficRecentVisits.vue")['default']>
export const LazyAdminTrendBars: LazyComponent<typeof import("../app/components/admin/TrendBars.vue")['default']>
export const LazyAlbumCard: LazyComponent<typeof import("../app/components/album/AlbumCard.vue")['default']>
export const LazyAlbumGrid: LazyComponent<typeof import("../app/components/album/AlbumGrid.vue")['default']>
export const LazyAlbumLightBox: LazyComponent<typeof import("../app/components/album/AlbumLightBox.vue")['default']>
export const LazyAlbumPhotoGrid: LazyComponent<typeof import("../app/components/album/AlbumPhotoGrid.vue")['default']>
export const LazyArticleArchiveItem: LazyComponent<typeof import("../app/components/article/ArchiveItem.vue")['default']>
export const LazyArticleArchiveStats: LazyComponent<typeof import("../app/components/article/ArchiveStats.vue")['default']>
export const LazyArticleArchiveTimeline: LazyComponent<typeof import("../app/components/article/ArchiveTimeline.vue")['default']>
export const LazyArticleContent: LazyComponent<typeof import("../app/components/article/ArticleContent.vue")['default']>
export const LazyArticleNav: LazyComponent<typeof import("../app/components/article/ArticleNav.vue")['default']>
export const LazyArticleReaders: LazyComponent<typeof import("../app/components/article/ArticleReaders.vue")['default']>
export const LazyArticleStatsBar: LazyComponent<typeof import("../app/components/article/ArticleStatsBar.vue")['default']>
export const LazyArticleCodeCopyButton: LazyComponent<typeof import("../app/components/article/CodeCopyButton.vue")['default']>
export const LazyArticleCommentBubble: LazyComponent<typeof import("../app/components/article/CommentBubble.vue")['default']>
export const LazyArticleCommentSection: LazyComponent<typeof import("../app/components/article/CommentSection.vue")['default']>
export const LazyArticleHeadingAnchorButton: LazyComponent<typeof import("../app/components/article/HeadingAnchorButton.vue")['default']>
export const LazyArticleImageLightbox: LazyComponent<typeof import("../app/components/article/ImageLightbox.vue")['default']>
export const LazyArticleMarkdown: LazyComponent<typeof import("../app/components/article/Markdown.vue")['default']>
export const LazyArticleReadingResume: LazyComponent<typeof import("../app/components/article/ReadingResume.vue")['default']>
export const LazyArticleRelatedPosts: LazyComponent<typeof import("../app/components/article/RelatedPosts.vue")['default']>
export const LazyArticleStickyHeader: LazyComponent<typeof import("../app/components/article/StickyHeader.vue")['default']>
export const LazyArticleTableOfContents: LazyComponent<typeof import("../app/components/article/TableOfContents.vue")['default']>
export const LazyAuthForgotForm: LazyComponent<typeof import("../app/components/auth/AuthForgotForm.vue")['default']>
export const LazyAuthLoginForm: LazyComponent<typeof import("../app/components/auth/AuthLoginForm.vue")['default']>
export const LazyAuthModal: LazyComponent<typeof import("../app/components/auth/AuthModal.vue")['default']>
export const LazyAuthPanel: LazyComponent<typeof import("../app/components/auth/AuthPanel.vue")['default']>
export const LazyAuthRegisterForm: LazyComponent<typeof import("../app/components/auth/AuthRegisterForm.vue")['default']>
export const LazyBlogAppearanceEntry: LazyComponent<typeof import("../app/components/blog/AppearanceEntry.vue")['default']>
export const LazyBlogPostCard: LazyComponent<typeof import("../app/components/blog/PostCard.vue")['default']>
export const LazyBlogPostCardList: LazyComponent<typeof import("../app/components/blog/PostCardList.vue")['default']>
export const LazyBlogPostCardMeta: LazyComponent<typeof import("../app/components/blog/PostCardMeta.vue")['default']>
export const LazyBlogPostDisplayModeToggle: LazyComponent<typeof import("../app/components/blog/PostDisplayModeToggle.vue")['default']>
export const LazyBlogPostPaginationBar: LazyComponent<typeof import("../app/components/blog/PostPaginationBar.vue")['default']>
export const LazyBlogPostTabs: LazyComponent<typeof import("../app/components/blog/PostTabs.vue")['default']>
export const LazyBlogPostTaxonomyPage: LazyComponent<typeof import("../app/components/blog/PostTaxonomyPage.vue")['default']>
export const LazyBlogRecentPosts: LazyComponent<typeof import("../app/components/blog/RecentPosts.vue")['default']>
export const LazyBlogRssSubscribeLinks: LazyComponent<typeof import("../app/components/blog/RssSubscribeLinks.vue")['default']>
export const LazyBlogRssSubscribeModal: LazyComponent<typeof import("../app/components/blog/RssSubscribeModal.vue")['default']>
export const LazyBlogSetupWatermark: LazyComponent<typeof import("../app/components/blog/SetupWatermark.vue")['default']>
export const LazyBlogSubscribeCard: LazyComponent<typeof import("../app/components/blog/SubscribeCard.vue")['default']>
export const LazyBlogThemeSwitcher: LazyComponent<typeof import("../app/components/blog/ThemeSwitcher.vue")['default']>
export const LazyCommonAppLoadingScreen: LazyComponent<typeof import("../app/components/common/AppLoadingScreen.vue")['default']>
export const LazyCommonAppLoadingTopBar: LazyComponent<typeof import("../app/components/common/AppLoadingTopBar.vue")['default']>
export const LazyCommonAppearanceDrawer: LazyComponent<typeof import("../app/components/common/AppearanceDrawer.vue")['default']>
export const LazyCommonBaseCard: LazyComponent<typeof import("../app/components/common/BaseCard.vue")['default']>
export const LazyCommonCodeBlock: LazyComponent<typeof import("../app/components/common/CodeBlock.vue")['default']>
export const LazyCommonContentImage: LazyComponent<typeof import("../app/components/common/ContentImage.vue")['default']>
export const LazyCommonContextDrawer: LazyComponent<typeof import("../app/components/common/ContextDrawer.vue")['default']>
export const LazyCommonCustomScrollbar: LazyComponent<typeof import("../app/components/common/CustomScrollbar.vue")['default']>
export const LazyCommonDatePicker: LazyComponent<typeof import("../app/components/common/DatePicker.vue")['default']>
export const LazyCommonDatePickerPanel: LazyComponent<typeof import("../app/components/common/DatePickerPanel.vue")['default']>
export const LazyCommonGuestIdentityForm: LazyComponent<typeof import("../app/components/common/GuestIdentityForm.vue")['default']>
export const LazyCommonGuestIdentityModal: LazyComponent<typeof import("../app/components/common/GuestIdentityModal.vue")['default']>
export const LazyCommonImageFailure: LazyComponent<typeof import("../app/components/common/ImageFailure.vue")['default']>
export const LazyCommonImageFrame: LazyComponent<typeof import("../app/components/common/ImageFrame.vue")['default']>
export const LazyCommonKeyboardShortcutsHelp: LazyComponent<typeof import("../app/components/common/KeyboardShortcutsHelp.vue")['default']>
export const LazyCommonLiveOnlineBadge: LazyComponent<typeof import("../app/components/common/LiveOnlineBadge.vue")['default']>
export const LazyCommonMarkdownImages: LazyComponent<typeof import("../app/components/common/MarkdownImages.vue")['default']>
export const LazyCommonPageFrame: LazyComponent<typeof import("../app/components/common/PageFrame.vue")['default']>
export const LazyCommonPageHeader: LazyComponent<typeof import("../app/components/common/PageHeader.vue")['default']>
export const LazyCommonReadingProgress: LazyComponent<typeof import("../app/components/common/ReadingProgress.vue")['default']>
export const LazyCommonRelatedContent: LazyComponent<typeof import("../app/components/common/RelatedContent.vue")['default']>
export const LazyCommonRequestFeedback: LazyComponent<typeof import("../app/components/common/RequestFeedback.vue")['default']>
export const LazyCommonSearchBox: LazyComponent<typeof import("../app/components/common/SearchBox.vue")['default']>
export const LazyCommonSearchHighlight: LazyComponent<typeof import("../app/components/common/SearchHighlight.vue")['default']>
export const LazyCommonSearchModal: LazyComponent<typeof import("../app/components/common/SearchModal.vue")['default']>
export const LazyCommonShareButtons: LazyComponent<typeof import("../app/components/common/ShareButtons.vue")['default']>
export const LazyCommonSiteAnnouncement: LazyComponent<typeof import("../app/components/common/SiteAnnouncement.vue")['default']>
export const LazyCommonStateBlock: LazyComponent<typeof import("../app/components/common/StateBlock.vue")['default']>
export const LazyCommonSubmissionTrap: LazyComponent<typeof import("../app/components/common/SubmissionTrap.vue")['default']>
export const LazyCommonThemeLoadError: LazyComponent<typeof import("../app/components/common/ThemeLoadError.vue")['default']>
export const LazyCommonThemeSidebarPortal: LazyComponent<typeof import("../app/components/common/ThemeSidebarPortal.vue")['default']>
export const LazyCommonToastContainer: LazyComponent<typeof import("../app/components/common/ToastContainer.vue")['default']>
export const LazyCommonTooltip: LazyComponent<typeof import("../app/components/common/Tooltip.vue")['default']>
export const LazyCommonAppearanceAnimationSection: LazyComponent<typeof import("../app/components/common/appearance/AppearanceAnimationSection.vue")['default']>
export const LazyCommonAppearanceColorModeSection: LazyComponent<typeof import("../app/components/common/appearance/AppearanceColorModeSection.vue")['default']>
export const LazyCommonAppearanceThemeSection: LazyComponent<typeof import("../app/components/common/appearance/AppearanceThemeSection.vue")['default']>
export const LazyCommonScrollbarBackToTop: LazyComponent<typeof import("../app/components/common/scrollbar/ScrollbarBackToTop.vue")['default']>
export const LazyCommonScrollbarTrack: LazyComponent<typeof import("../app/components/common/scrollbar/ScrollbarTrack.vue")['default']>
export const LazyCommonSearchModalGroup: LazyComponent<typeof import("../app/components/common/search/SearchModalGroup.vue")['default']>
export const LazyCommonSearchModalHint: LazyComponent<typeof import("../app/components/common/search/SearchModalHint.vue")['default']>
export const LazyDevDebugPanel: LazyComponent<typeof import("../app/components/dev/DevDebugPanel.vue")['default']>
export const LazyDevPreviewBadge: LazyComponent<typeof import("../app/components/dev/DevPreviewBadge.vue")['default']>
export const LazyDevDebugAuthSection: LazyComponent<typeof import("../app/components/dev/debug/DevDebugAuthSection.vue")['default']>
export const LazyDevDebugEnvSection: LazyComponent<typeof import("../app/components/dev/debug/DevDebugEnvSection.vue")['default']>
export const LazyDevDebugFab: LazyComponent<typeof import("../app/components/dev/debug/DevDebugFab.vue")['default']>
export const LazyDevDebugHeader: LazyComponent<typeof import("../app/components/dev/debug/DevDebugHeader.vue")['default']>
export const LazyDevDebugPreviewSection: LazyComponent<typeof import("../app/components/dev/debug/DevDebugPreviewSection.vue")['default']>
export const LazyDevDebugRouteSection: LazyComponent<typeof import("../app/components/dev/debug/DevDebugRouteSection.vue")['default']>
export const LazyDevDebugViewportSection: LazyComponent<typeof import("../app/components/dev/debug/DevDebugViewportSection.vue")['default']>
export const LazyFlashAISearchModal: LazyComponent<typeof import("../app/components/flash/FlashAISearchModal.vue")['default']>
export const LazyFlashDetailNav: LazyComponent<typeof import("../app/components/flash/FlashDetailNav.vue")['default']>
export const LazyFlashEditor: LazyComponent<typeof import("../app/components/flash/FlashEditor.vue")['default']>
export const LazyFlashEditorHeader: LazyComponent<typeof import("../app/components/flash/FlashEditorHeader.vue")['default']>
export const LazyFlashEditorImages: LazyComponent<typeof import("../app/components/flash/FlashEditorImages.vue")['default']>
export const LazyFlashEditorToolbar: LazyComponent<typeof import("../app/components/flash/FlashEditorToolbar.vue")['default']>
export const LazyFlashImageGrid: LazyComponent<typeof import("../app/components/flash/FlashImageGrid.vue")['default']>
export const LazyFlashImageLightBox: LazyComponent<typeof import("../app/components/flash/FlashImageLightBox.vue")['default']>
export const LazyFlashNoteCard: LazyComponent<typeof import("../app/components/flash/FlashNoteCard.vue")['default']>
export const LazyFlashNoteCardComments: LazyComponent<typeof import("../app/components/flash/FlashNoteCardComments.vue")['default']>
export const LazyFlashNoteCardFooter: LazyComponent<typeof import("../app/components/flash/FlashNoteCardFooter.vue")['default']>
export const LazyFlashNoteList: LazyComponent<typeof import("../app/components/flash/FlashNoteList.vue")['default']>
export const LazyFlashPageFilters: LazyComponent<typeof import("../app/components/flash/FlashPageFilters.vue")['default']>
export const LazyFlashPageHeader: LazyComponent<typeof import("../app/components/flash/FlashPageHeader.vue")['default']>
export const LazyFlashPageSidebar: LazyComponent<typeof import("../app/components/flash/FlashPageSidebar.vue")['default']>
export const LazyGalleryFilter: LazyComponent<typeof import("../app/components/gallery/GalleryFilter.vue")['default']>
export const LazyGalleryGrid: LazyComponent<typeof import("../app/components/gallery/GalleryGrid.vue")['default']>
export const LazyGalleryItem: LazyComponent<typeof import("../app/components/gallery/GalleryItem.vue")['default']>
export const LazyGalleryStats: LazyComponent<typeof import("../app/components/gallery/GalleryStats.vue")['default']>
export const LazyGalleryGearCard: LazyComponent<typeof import("../app/components/gallery/GearCard.vue")['default']>
export const LazyGalleryLightBox: LazyComponent<typeof import("../app/components/gallery/LightBox.vue")['default']>
export const LazyGuestbookActiveMembers: LazyComponent<typeof import("../app/components/guestbook/ActiveMembers.vue")['default']>
export const LazyGuestbookChatRules: LazyComponent<typeof import("../app/components/guestbook/ChatRules.vue")['default']>
export const LazyGuestbookChatStats: LazyComponent<typeof import("../app/components/guestbook/ChatStats.vue")['default']>
export const LazyGuestbookEmptyState: LazyComponent<typeof import("../app/components/guestbook/EmptyState.vue")['default']>
export const LazyGuestbookComposer: LazyComponent<typeof import("../app/components/guestbook/GuestbookComposer.vue")['default']>
export const LazyGuestbookFeedFeedback: LazyComponent<typeof import("../app/components/guestbook/GuestbookFeedFeedback.vue")['default']>
export const LazyGuestbookHeader: LazyComponent<typeof import("../app/components/guestbook/GuestbookHeader.vue")['default']>
export const LazyGuestbookHistoryLoader: LazyComponent<typeof import("../app/components/guestbook/GuestbookHistoryLoader.vue")['default']>
export const LazyGuestbookNavPills: LazyComponent<typeof import("../app/components/guestbook/GuestbookNavPills.vue")['default']>
export const LazyGuestbookOverlays: LazyComponent<typeof import("../app/components/guestbook/GuestbookOverlays.vue")['default']>
export const LazyGuestbookMessageBubble: LazyComponent<typeof import("../app/components/guestbook/MessageBubble.vue")['default']>
export const LazyGuestbookMessageBubbleActions: LazyComponent<typeof import("../app/components/guestbook/MessageBubbleActions.vue")['default']>
export const LazyGuestbookMessageBubbleAvatar: LazyComponent<typeof import("../app/components/guestbook/MessageBubbleAvatar.vue")['default']>
export const LazyGuestbookMessageBubbleExtras: LazyComponent<typeof import("../app/components/guestbook/MessageBubbleExtras.vue")['default']>
export const LazyGuestbookMessageBubbleMeta: LazyComponent<typeof import("../app/components/guestbook/MessageBubbleMeta.vue")['default']>
export const LazyGuestbookMessageBubbleReply: LazyComponent<typeof import("../app/components/guestbook/MessageBubbleReply.vue")['default']>
export const LazyGuestbookMessageInput: LazyComponent<typeof import("../app/components/guestbook/MessageInput.vue")['default']>
export const LazyGuestbookMessageInputFooter: LazyComponent<typeof import("../app/components/guestbook/MessageInputFooter.vue")['default']>
export const LazyGuestbookMessageInputReplyBar: LazyComponent<typeof import("../app/components/guestbook/MessageInputReplyBar.vue")['default']>
export const LazyGuestbookMessageList: LazyComponent<typeof import("../app/components/guestbook/MessageList.vue")['default']>
export const LazyGuestbookMessageSkeleton: LazyComponent<typeof import("../app/components/guestbook/MessageSkeleton.vue")['default']>
export const LazyGuestbookOverview: LazyComponent<typeof import("../app/components/guestbook/Overview.vue")['default']>
export const LazyGuestbookPinnedMessage: LazyComponent<typeof import("../app/components/guestbook/PinnedMessage.vue")['default']>
export const LazyLayoutLocaleSwitch: LazyComponent<typeof import("../app/components/layout/LocaleSwitch.vue")['default']>
export const LazyLayoutMobileNav: LazyComponent<typeof import("../app/components/layout/MobileNav.vue")['default']>
export const LazyLayoutSkipLinks: LazyComponent<typeof import("../app/components/layout/SkipLinks.vue")['default']>
export const LazyLayoutStatusFooter: LazyComponent<typeof import("../app/components/layout/StatusFooter.vue")['default']>
export const LazyLinkApplicationForm: LazyComponent<typeof import("../app/components/link/LinkApplicationForm.vue")['default']>
export const LazyLinkCard: LazyComponent<typeof import("../app/components/link/LinkCard.vue")['default']>
export const LazyLinkForm: LazyComponent<typeof import("../app/components/link/LinkForm.vue")['default']>
export const LazyLinkGrid: LazyComponent<typeof import("../app/components/link/LinkGrid.vue")['default']>
export const LazyLinkPagination: LazyComponent<typeof import("../app/components/link/LinkPagination.vue")['default']>
export const LazyLinkRules: LazyComponent<typeof import("../app/components/link/LinkRules.vue")['default']>
export const LazyLinkSidebarContent: LazyComponent<typeof import("../app/components/link/LinkSidebarContent.vue")['default']>
export const LazyLinkStats: LazyComponent<typeof import("../app/components/link/LinkStats.vue")['default']>
export const LazyLinkToolbar: LazyComponent<typeof import("../app/components/link/LinkToolbar.vue")['default']>
export const LazyLinkSiteInfoCard: LazyComponent<typeof import("../app/components/link/SiteInfoCard.vue")['default']>
export const LazyMomentInfoDrawer: LazyComponent<typeof import("../app/components/moment/InfoDrawer.vue")['default']>
export const LazyMomentInteractionDialogs: LazyComponent<typeof import("../app/components/moment/InteractionDialogs.vue")['default']>
export const LazyMomentArticleCard: LazyComponent<typeof import("../app/components/moment/MomentArticleCard.vue")['default']>
export const LazyMomentCard: LazyComponent<typeof import("../app/components/moment/MomentCard.vue")['default']>
export const LazyMomentCardFooter: LazyComponent<typeof import("../app/components/moment/MomentCardFooter.vue")['default']>
export const LazyMomentCardImages: LazyComponent<typeof import("../app/components/moment/MomentCardImages.vue")['default']>
export const LazyMomentCommentReplyBar: LazyComponent<typeof import("../app/components/moment/MomentCommentReplyBar.vue")['default']>
export const LazyMomentCommentSection: LazyComponent<typeof import("../app/components/moment/MomentCommentSection.vue")['default']>
export const LazyMomentDetailNav: LazyComponent<typeof import("../app/components/moment/MomentDetailNav.vue")['default']>
export const LazyMomentFilterSummary: LazyComponent<typeof import("../app/components/moment/MomentFilterSummary.vue")['default']>
export const LazyMomentLightBox: LazyComponent<typeof import("../app/components/moment/MomentLightBox.vue")['default']>
export const LazyMomentLinkCard: LazyComponent<typeof import("../app/components/moment/MomentLinkCard.vue")['default']>
export const LazyMomentList: LazyComponent<typeof import("../app/components/moment/MomentList.vue")['default']>
export const LazyMomentReactions: LazyComponent<typeof import("../app/components/moment/MomentReactions.vue")['default']>
export const LazyMomentUserPopover: LazyComponent<typeof import("../app/components/moment/MomentUserPopover.vue")['default']>
export const LazyProjectCard: LazyComponent<typeof import("../app/components/project/ProjectCard.vue")['default']>
export const LazyProjectFocusSection: LazyComponent<typeof import("../app/components/project/ProjectFocusSection.vue")['default']>
export const LazyProjectGrid: LazyComponent<typeof import("../app/components/project/ProjectGrid.vue")['default']>
export const LazyProjectSidebarContent: LazyComponent<typeof import("../app/components/project/ProjectSidebarContent.vue")['default']>
export const LazyProjectStats: LazyComponent<typeof import("../app/components/project/ProjectStats.vue")['default']>
export const LazyProjectTechStackCard: LazyComponent<typeof import("../app/components/project/TechStackCard.vue")['default']>
export const LazyPromptCard: LazyComponent<typeof import("../app/components/prompt/Card.vue")['default']>
export const LazyPromptDetail: LazyComponent<typeof import("../app/components/prompt/Detail.vue")['default']>
export const LazyPromptDetailBody: LazyComponent<typeof import("../app/components/prompt/DetailBody.vue")['default']>
export const LazyPromptDetailToolbar: LazyComponent<typeof import("../app/components/prompt/DetailToolbar.vue")['default']>
export const LazyPromptEditor: LazyComponent<typeof import("../app/components/prompt/Editor.vue")['default']>
export const LazyPromptEditorComparison: LazyComponent<typeof import("../app/components/prompt/EditorComparison.vue")['default']>
export const LazyPromptEditorFields: LazyComponent<typeof import("../app/components/prompt/EditorFields.vue")['default']>
export const LazyPromptEditorFooter: LazyComponent<typeof import("../app/components/prompt/EditorFooter.vue")['default']>
export const LazyPromptEditorVisual: LazyComponent<typeof import("../app/components/prompt/EditorVisual.vue")['default']>
export const LazyPromptGrid: LazyComponent<typeof import("../app/components/prompt/Grid.vue")['default']>
export const LazyPromptAuthBanner: LazyComponent<typeof import("../app/components/prompt/PromptAuthBanner.vue")['default']>
export const LazyPromptFeedState: LazyComponent<typeof import("../app/components/prompt/PromptFeedState.vue")['default']>
export const LazyPromptIntro: LazyComponent<typeof import("../app/components/prompt/PromptIntro.vue")['default']>
export const LazyPromptPagination: LazyComponent<typeof import("../app/components/prompt/PromptPagination.vue")['default']>
export const LazyPromptToolbar: LazyComponent<typeof import("../app/components/prompt/PromptToolbar.vue")['default']>
export const LazySearchPagePagination: LazyComponent<typeof import("../app/components/search/PagePagination.vue")['default']>
export const LazySearchPageResultGroup: LazyComponent<typeof import("../app/components/search/PageResultGroup.vue")['default']>
export const LazySearchPageResultItem: LazyComponent<typeof import("../app/components/search/PageResultItem.vue")['default']>
export const LazySetupAccountStep: LazyComponent<typeof import("../app/components/setup/SetupAccountStep.vue")['default']>
export const LazySetupAvatarPicker: LazyComponent<typeof import("../app/components/setup/SetupAvatarPicker.vue")['default']>
export const LazySetupProfileStep: LazyComponent<typeof import("../app/components/setup/SetupProfileStep.vue")['default']>
export const LazySetupStatusPanel: LazyComponent<typeof import("../app/components/setup/SetupStatusPanel.vue")['default']>
export const LazySetupWizardActions: LazyComponent<typeof import("../app/components/setup/SetupWizardActions.vue")['default']>
export const LazySidebarCategoryCard: LazyComponent<typeof import("../app/components/sidebar/CategoryCard.vue")['default']>
export const LazySidebarFlashCalendarCard: LazyComponent<typeof import("../app/components/sidebar/FlashCalendarCard.vue")['default']>
export const LazySidebarFlashTimeCapsuleCard: LazyComponent<typeof import("../app/components/sidebar/FlashTimeCapsuleCard.vue")['default']>
export const LazySidebarHeatmapGrid: LazyComponent<typeof import("../app/components/sidebar/HeatmapGrid.vue")['default']>
export const LazySidebarMomentAuthorCard: LazyComponent<typeof import("../app/components/sidebar/MomentAuthorCard.vue")['default']>
export const LazySidebarMomentCalendarCard: LazyComponent<typeof import("../app/components/sidebar/MomentCalendarCard.vue")['default']>
export const LazySidebarMomentInteractionCard: LazyComponent<typeof import("../app/components/sidebar/MomentInteractionCard.vue")['default']>
export const LazySidebarMomentLocationCard: LazyComponent<typeof import("../app/components/sidebar/MomentLocationCard.vue")['default']>
export const LazySidebarMomentPhotoWallCard: LazyComponent<typeof import("../app/components/sidebar/MomentPhotoWallCard.vue")['default']>
export const LazySidebarMomentTimeCapsuleCard: LazyComponent<typeof import("../app/components/sidebar/MomentTimeCapsuleCard.vue")['default']>
export const LazySidebarMomentTopicCard: LazyComponent<typeof import("../app/components/sidebar/MomentTopicCard.vue")['default']>
export const LazySidebarPostFilters: LazyComponent<typeof import("../app/components/sidebar/PostFilters.vue")['default']>
export const LazySidebarReadingHistoryCard: LazyComponent<typeof import("../app/components/sidebar/ReadingHistoryCard.vue")['default']>
export const LazySidebarRightSidebar: LazyComponent<typeof import("../app/components/sidebar/RightSidebar.vue")['default']>
export const LazySidebarSiteStatsCard: LazyComponent<typeof import("../app/components/sidebar/SiteStatsCard.vue")['default']>
export const LazySidebarTagCloudCard: LazyComponent<typeof import("../app/components/sidebar/TagCloudCard.vue")['default']>
export const LazySubscriptionAdminSettings: LazyComponent<typeof import("../app/components/subscription/AdminSettings.vue")['default']>
export const LazySubscriptionAnnual: LazyComponent<typeof import("../app/components/subscription/Annual.vue")['default']>
export const LazySubscriptionCard: LazyComponent<typeof import("../app/components/subscription/Card.vue")['default']>
export const LazySubscriptionCardDetailDialog: LazyComponent<typeof import("../app/components/subscription/CardDetailDialog.vue")['default']>
export const LazySubscriptionChart: LazyComponent<typeof import("../app/components/subscription/Chart.client.vue")['default']>
export const LazySubscriptionEditor: LazyComponent<typeof import("../app/components/subscription/Editor.vue")['default']>
export const LazySubscriptionFields: LazyComponent<typeof import("../app/components/subscription/Fields.vue")['default']>
export const LazySubscriptionFilters: LazyComponent<typeof import("../app/components/subscription/Filters.vue")['default']>
export const LazySubscriptionForecast: LazyComponent<typeof import("../app/components/subscription/Forecast.vue")['default']>
export const LazySubscriptionHistory: LazyComponent<typeof import("../app/components/subscription/History.vue")['default']>
export const LazySubscriptionPausedPeriodsField: LazyComponent<typeof import("../app/components/subscription/PausedPeriodsField.vue")['default']>
export const LazySubscriptionRecovery: LazyComponent<typeof import("../app/components/subscription/Recovery.vue")['default']>
export const LazySubscriptionStats: LazyComponent<typeof import("../app/components/subscription/Stats.vue")['default']>
export const LazySubscriptionFooter: LazyComponent<typeof import("../app/components/subscription/SubscriptionFooter.vue")['default']>
export const LazySubscriptionLocalPanel: LazyComponent<typeof import("../app/components/subscription/SubscriptionLocalPanel.vue")['default']>
export const LazySubscriptionSourceNav: LazyComponent<typeof import("../app/components/subscription/SubscriptionSourceNav.vue")['default']>
export const LazySubscriptionToolbar: LazyComponent<typeof import("../app/components/subscription/SubscriptionToolbar.vue")['default']>
export const LazyTabAddBookmarkDialog: LazyComponent<typeof import("../app/components/tab/TabAddBookmarkDialog.vue")['default']>
export const LazyTabAddCategoryDialog: LazyComponent<typeof import("../app/components/tab/TabAddCategoryDialog.vue")['default']>
export const LazyTabBookmarkGrid: LazyComponent<typeof import("../app/components/tab/TabBookmarkGrid.vue")['default']>
export const LazyTabBookmarkItem: LazyComponent<typeof import("../app/components/tab/TabBookmarkItem.vue")['default']>
export const LazyTabCommandPalette: LazyComponent<typeof import("../app/components/tab/TabCommandPalette.vue")['default']>
export const LazyTabCommandPaletteItem: LazyComponent<typeof import("../app/components/tab/TabCommandPaletteItem.vue")['default']>
export const LazyTabCompactTools: LazyComponent<typeof import("../app/components/tab/TabCompactTools.vue")['default']>
export const LazyTabContextMenu: LazyComponent<typeof import("../app/components/tab/TabContextMenu.vue")['default']>
export const LazyTabGreetingHeader: LazyComponent<typeof import("../app/components/tab/TabGreetingHeader.vue")['default']>
export const LazyTabGuestNotice: LazyComponent<typeof import("../app/components/tab/TabGuestNotice.vue")['default']>
export const LazyTabIconPicker: LazyComponent<typeof import("../app/components/tab/TabIconPicker.vue")['default']>
export const LazyTabIconPickerUpload: LazyComponent<typeof import("../app/components/tab/TabIconPickerUpload.vue")['default']>
export const LazyTabImportDialog: LazyComponent<typeof import("../app/components/tab/TabImportDialog.vue")['default']>
export const LazyTabImportModeOptions: LazyComponent<typeof import("../app/components/tab/TabImportModeOptions.vue")['default']>
export const LazyTabSearchBar: LazyComponent<typeof import("../app/components/tab/TabSearchBar.vue")['default']>
export const LazyTabSettingsDrawer: LazyComponent<typeof import("../app/components/tab/TabSettingsDrawer.vue")['default']>
export const LazyTabSidebarAddCategory: LazyComponent<typeof import("../app/components/tab/TabSidebarAddCategory.vue")['default']>
export const LazyTabSidebarBottom: LazyComponent<typeof import("../app/components/tab/TabSidebarBottom.vue")['default']>
export const LazyTabSidebarFloating: LazyComponent<typeof import("../app/components/tab/TabSidebarFloating.vue")['default']>
export const LazyTabWallpaperLayer: LazyComponent<typeof import("../app/components/tab/TabWallpaperLayer.vue")['default']>
export const LazyTabSettingsAbout: LazyComponent<typeof import("../app/components/tab/settings/TabSettingsAbout.vue")['default']>
export const LazyTabSettingsData: LazyComponent<typeof import("../app/components/tab/settings/TabSettingsData.vue")['default']>
export const LazyTabSettingsIcon: LazyComponent<typeof import("../app/components/tab/settings/TabSettingsIcon.vue")['default']>
export const LazyTabSettingsLayout: LazyComponent<typeof import("../app/components/tab/settings/TabSettingsLayout.vue")['default']>
export const LazyTabSettingsProfile: LazyComponent<typeof import("../app/components/tab/settings/TabSettingsProfile.vue")['default']>
export const LazyTabSettingsSearch: LazyComponent<typeof import("../app/components/tab/settings/TabSettingsSearch.vue")['default']>
export const LazyTabSettingsSidebar: LazyComponent<typeof import("../app/components/tab/settings/TabSettingsSidebar.vue")['default']>
export const LazyTabSettingsTheme: LazyComponent<typeof import("../app/components/tab/settings/TabSettingsTheme.vue")['default']>
export const LazyTabSettingsTime: LazyComponent<typeof import("../app/components/tab/settings/TabSettingsTime.vue")['default']>
export const LazyThemeDefaultPostCard: LazyComponent<typeof import("../app/components/theme/DefaultPostCard.vue")['default']>
export const LazyThemeDefaultStatusFooter: LazyComponent<typeof import("../app/components/theme/DefaultStatusFooter.vue")['default']>
/**
 * Lazy-loaded version of `<NuxtWelcome>`.
 *
 * Displays the welcome screen used by new Nuxt projects.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
 */
export const LazyNuxtWelcome: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
/**
 * Lazy-loaded version of `<NuxtLayout>`.
 *
 * Renders the selected layout around pages or error content.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
 */
export const LazyNuxtLayout: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
/**
 * Lazy-loaded version of `<NuxtErrorBoundary>`.
 *
 * Catches client-side errors from its default slot and renders an error slot.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
 */
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
/**
 * Lazy-loaded version of `<ClientOnly>`.
 *
 * Renders its default slot only on the client, with an optional server fallback.
 *
 * @see https://nuxt.com/docs/4.x/api/components/client-only
 */
export const LazyClientOnly: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/client-only")['default']>
/**
 * Lazy-loaded version of `<DevOnly>`.
 *
 * Renders its content only during development.
 *
 * @see https://nuxt.com/docs/4.x/api/components/dev-only
 */
export const LazyDevOnly: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
/**
 * Lazy-loaded version of `<NuxtLink>`.
 *
 * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
 */
export const LazyNuxtLink: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
/**
 * Lazy-loaded version of `<NuxtLoadingIndicator>`.
 *
 * Displays a progress bar during page navigation.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
 */
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
/**
 * Lazy-loaded version of `<NuxtTime>`.
 *
 * Formats dates and times consistently across server and client using the user's locale.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
 */
export const LazyNuxtTime: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
/**
 * Lazy-loaded version of `<NuxtRouteAnnouncer>`.
 *
 * Announces route changes to assistive technologies using the current page title.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
 */
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
/**
 * Lazy-loaded version of `<NuxtAnnouncer>`.
 *
 * Announces dynamic content changes to assistive technologies.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
 */
export const LazyNuxtAnnouncer: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue")['default']>
export const LazyNuxtPicture: LazyComponent<typeof import("../../../../node_modules/.pnpm/@nuxt+image@2.1.0_@types+node@25.9.8_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rol_f2kb6b6lnbwbgyfttmck7672ci/node_modules/@nuxt/image/dist/runtime/components/NuxtPicture.vue")['default']>
export const LazyColorScheme: LazyComponent<typeof import("../../../../node_modules/.pnpm/@nuxtjs+color-mode@4.0.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7__qejtbzx7zqov2smapontjh557a/node_modules/@nuxtjs/color-mode/dist/runtime/component.vue")['default']>
export const LazyIcon: LazyComponent<typeof import("../../../../node_modules/.pnpm/@nuxt+icon@2.5.1_magic-string@1.4.5_magicast@0.5.5_oxc-parser@0.141.0_rolldown@1.2.7_unplugin_vu4moeqgoygwl2m3zwgm6j6ydq/node_modules/@nuxt/icon/dist/runtime/components/index")['default']>
export const LazyNuxtLinkLocale: LazyComponent<typeof import("../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']>
export const LazySwitchLocalePathLink: LazyComponent<typeof import("../../../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+schema@4.6.4_@vue+compiler-dom@3.5.45_db0@0.3.4_dotenv@17.4.2_esbui_e6e5qt23lf2httbhqbgyojtkvi/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']>
/**
 * Lazy-loaded version of `<NuxtPage>`.
 *
 * Renders the current page from the `pages/` directory.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
 */
export const LazyNuxtPage: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/head/runtime/components")['Body']>
/**
 * Lazy-loaded version of `<NuxtIsland>`.
 *
 * Renders a non-interactive server component without shipping client-side JavaScript.
 *
 * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
 */
export const LazyNuxtIsland: LazyComponent<typeof import("../../../../node_modules/.pnpm/nuxt@4.6.4_patch_hash=w2mirssipiidicgjacahwnbyg4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@_pnzdobyqp532grmexjqvx27nde/node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
