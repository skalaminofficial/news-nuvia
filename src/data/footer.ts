import {
  siFacebook,
  siInstagram,
  siOdnoklassniki,
  siThreads,
  siTiktok,
  siX,
  siYoutube,
} from 'simple-icons';

export const ABOUT_URL = 'https://nuvia-about.pages.dev/about';

export const HELP_CENTER_URL = 'https://help-nuvia.pages.dev';

// হেল্প সেন্টারে শুধু en ও bn আছে; অন্য ভাষায় ইংরেজি ফর্ম খুলবে
export const helpContactUrl = (lang: string) =>
  `${HELP_CENTER_URL}/${lang === 'bn' ? 'bn' : 'en'}/contact/`;

export const NUVIA_SITE = {
  appUrl: 'https://nuviaweb.pages.dev',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/Nuviaofficial101', icon: siFacebook },
    { label: 'Instagram', href: 'https://www.instagram.com/nuviaofficial01', icon: siInstagram },
    { label: 'TikTok', href: 'https://tiktok.com/@nuvia.technologie', icon: siTiktok },
    { label: 'YouTube', href: 'https://youtube.com/@nuviatechnologies', icon: siYoutube },
    { label: 'Threads', href: 'https://www.threads.com/@nuviaofficial101', icon: siThreads },
    { label: 'X', href: 'https://x.com/Connectforge01', icon: siX },
    { label: 'OK.ru', href: 'https://ok.ru/profile/910725736777', icon: siOdnoklassniki },
  ],
};
