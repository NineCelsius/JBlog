"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SAFE_INITIAL_SITE_VALUES_EN = exports.SAFE_INITIAL_SITE_VALUES = exports.LEGACY_SANITIZED_SITE_VALUES = exports.EMPTY_INITIAL_ABOUT = exports.LEGACY_INITIAL_SITE_VALUES = exports.SAFE_INITIAL_PROFILE_REASON = exports.INITIAL_PROFILE_REASON_EN = exports.INITIAL_PROFILE_REASON = void 0;
exports.initialSiteProfile = initialSiteProfile;
exports.INITIAL_PROFILE_REASON = '初始站点资料';
exports.INITIAL_PROFILE_REASON_EN = 'Initial site settings';
exports.SAFE_INITIAL_PROFILE_REASON = '收起未经确认的初始个人资料';
exports.LEGACY_INITIAL_SITE_VALUES = {
    name: 'TixXin Blog',
    description: 'TixXin 的个人博客，分享技术文章、项目经验与生活随笔',
    ownerName: 'TixXin',
    ownerTitle: '前端开发工程师，热爱开源与技术分享',
    avatar: '/avatar-photo.webp',
    avatarAlt: 'TixXin 的头像',
    seoTitle: '',
    seoDescription: '',
    announcement: '',
    announcementUpdatedAt: '',
    presenceLabel: '',
    presenceSignature: '',
    launchedAt: '',
    socials: [
        { icon: 'lucide:github', label: 'GitHub', href: 'https://github.com/TixXin' },
        { icon: 'lucide:twitter', label: 'Twitter', href: 'https://twitter.com/TixXin' },
        { icon: 'lucide:mail', label: 'Email', href: 'mailto:hi@tix.xin' },
    ],
};
exports.EMPTY_INITIAL_ABOUT = { visible: false, introduction: '', sections: [] };
exports.LEGACY_SANITIZED_SITE_VALUES = {
    ...exports.LEGACY_INITIAL_SITE_VALUES,
    ownerName: 'tixxin',
    ownerTitle: '',
    avatar: '/avatar.svg',
    avatarAlt: '博主头像',
    socials: [],
    about: exports.EMPTY_INITIAL_ABOUT,
};
exports.SAFE_INITIAL_SITE_VALUES = {
    name: 'My Blog',
    description: '',
    ownerName: '博主',
    ownerTitle: '',
    avatar: '/avatar.svg',
    avatarAlt: '博主头像',
    seoTitle: '',
    seoDescription: '',
    announcement: '',
    announcementUpdatedAt: '',
    presenceLabel: '',
    presenceSignature: '',
    launchedAt: '',
    socials: [],
    about: exports.EMPTY_INITIAL_ABOUT,
};
exports.SAFE_INITIAL_SITE_VALUES_EN = {
    ...exports.SAFE_INITIAL_SITE_VALUES,
    ownerName: 'Blogger',
    avatarAlt: 'Blogger avatar',
};
function initialSiteProfile(locale) {
    return locale === 'en'
        ? { values: exports.SAFE_INITIAL_SITE_VALUES_EN, reason: exports.INITIAL_PROFILE_REASON_EN }
        : { values: exports.SAFE_INITIAL_SITE_VALUES, reason: exports.INITIAL_PROFILE_REASON };
}
//# sourceMappingURL=initial-profile.js.map