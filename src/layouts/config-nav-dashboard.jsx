import { Link } from 'react-router-dom';

import { Stack } from '@mui/material';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';
import { SvgColor } from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => <SvgColor src={`${CONFIG.site.basePath}/assets/icons/navbar/${name}.svg`} />;

const ICONS = {
  dashboard: icon('ic-dashboard'),
  fileManager: icon('ic-folder'),
  poster: icon('image'),
  social: icon('social'),
  contactUs: icon('phone'),
  objects: icon('content'),
  videoFrame: icon('video-frame'),
  person: icon('person'),
  category: icon('category'),
  season: icon('box-outline'),
  genre: icon('movie-line'),
  subtitle: icon('subtitle'),
  ugc: icon('interaction'),
  feedback: icon('feedback'),
  ad: icon('ad'),
  slider: icon('slider-vertical'),
  adPicture: icon('ad-picture'),
  movingAd: icon('text'),
  comment: icon('comment'),
  videoCard: icon('movie-info'),
  live: icon('live'),
  question: icon('question'),
  userQuestion: icon('circle-tick'),
  singleQuiz: icon('singleQuiz'),
  serialQuiz: icon('serialQuiz'),
  ticket: icon('message'),
  user: icon('user-scan'),
  admin: icon('ic-user'),
};

// ----------------------------------------------------------------------

const LinkToNew = ({ link }) => (
  <Stack
    direction="row"
    gap={1}
    component={Link}
    to={link}
    sx={{ color: "white", textDecoration: "none" }}
  >
    <Iconify icon="mingcute:add-line" width={20} />
    {/* <Typography sx={{ fontSize: 12 }}>اضافه کردن</Typography> */}
  </Stack>
)

// ----------------------------------------------------------------------

export const navData = [
  /**
   * Overview
   */
  {
    items: [
      { title: 'داشبورد', path: paths.dashboard.root, icon: ICONS.dashboard },
    ],
  },
  /**
   * Poster
   */
  {
    subheader: 'پوستر ها',
    items: [
      { title: 'لیست پوستر ها', path: paths.dashboard.poster.root, icon: ICONS.poster },
    ],
  },
  /**
   * FileManager
   */
  {
    subheader: 'فایل ها',
    items: [
      { title: 'مدیریت فایل ها', path: paths.dashboard.fileManager.root, icon: ICONS.fileManager },
    ],
  },
  /**
   * Contact us
   */
  {
    subheader: 'تماس باما',
    items: [
      {
        title: 'تماس باما',
        path: paths.dashboard.contactUs.root,
        icon: ICONS.contactUs
      },
      {
        title: 'شبکه های اجتماعی',
        path: paths.dashboard.social.root,
        icon: ICONS.social,
      },
    ],
  },
  {
    subheader: 'محتوا',
    items: [
      {
        title: 'آبجکت ها',
        path: paths.dashboard.objects.root,
        icon: ICONS.objects,
        // info: <LinkToNew link={paths.dashboard.objects.new} />
      },
      {
        title: 'اسلایدر ها',
        path: paths.dashboard.slider.root,
        icon: ICONS.slider,
        // info: <LinkToNew link={paths.dashboard.objects.new} />
      },
      {
        title: 'اشخاص',
        path: paths.dashboard.person.root,
        icon: ICONS.person,
        // info: <LinkToNew link={paths.dashboard.person.new} />
      },
      {
        title: 'دسته بندی ها',
        path: paths.dashboard.mediaType.root,
        icon: ICONS.category,
        // info: <LinkToNew link={paths.dashboard.objects.new} />
      },
      {
        title: 'زیرنویس ها',
        path: paths.dashboard.subtitle.root,
        icon: ICONS.subtitle,
        // info: <LinkToNew link={paths.dashboard.subtitle.new} />
      },
      {
        title: 'فصل ها',
        path: paths.dashboard.season.root,
        icon: ICONS.season,
        // info: <LinkToNew link={paths.dashboard.season.new} />
      },
      {
        title: 'محتوا',
        path: paths.dashboard.video.root,
        icon: ICONS.videoFrame,
        // info: <LinkToNew link={paths.dashboard.video.new} />
      },
      {
        title: 'ژانر ها',
        path: paths.dashboard.genre.root,
        icon: ICONS.genre,
        // info: <LinkToNew link={paths.dashboard.genre.new} />
      },
    ],
  },
  /**
   * Interaction
   */
  {
    subheader: 'تعامل ها',
    items: [
      {
        title: 'تعامل با برنامه',
        path: paths.dashboard.ugc.root,
        icon: ICONS.ugc,
      },
      {
        title: 'بازخورد',
        path: paths.dashboard.feedback.root,
        icon: ICONS.feedback,
      },
      {
        title: 'تبلیغات ابتدا / انتها ویدیو',
        path: paths.dashboard.ads.root,
        icon: ICONS.ad,
      },
      {
        title: 'تبلیغات وسط ویدیو',
        path: paths.dashboard.midroll.root,
        icon: ICONS.ad,
      },
      {
        title: 'تصویر تبلیغاتی',
        path: paths.dashboard.pictureAd.root,
        icon: ICONS.adPicture,
      },
      {
        title: 'زیرنویس تبلیغاتی',
        path: paths.dashboard.movingAd.root,
        icon: ICONS.movingAd,
      },
      {
        title: 'نظرات',
        path: paths.dashboard.comment.root,
        icon: ICONS.comment,
      },
      {
        title: 'کارت های ویدیو',
        path: paths.dashboard.videoCard.root,
        icon: ICONS.videoCard,
      },

    ],
  },
  /**
   * Live
   */
  {
    subheader: 'پخش زنده',
    items: [
      {
        title: 'پخش زنده صفحه اصلی',
        path: paths.dashboard.live.root,
        icon: ICONS.live,
      },
    ],
  },
  /**
   * Quiz
   */
  {
    subheader: 'مسابقه',
    items: [
      {
        title: 'سوالات',
        path: paths.dashboard.question.root,
        icon: ICONS.question,
      },
      {
        title: 'نتایج مسابقه',
        path: paths.dashboard.userQuestion.root,
        icon: ICONS.userQuestion,
      },
      {
        title: 'کوییز',
        path: paths.dashboard.singleQuiz.root,
        icon: ICONS.singleQuiz,
      },
      {
        title: 'کوییز سریالی',
        path: paths.dashboard.serialQuiz.root,
        icon: ICONS.serialQuiz,
      },
    ],
  },
  /**
   * Ticket
   */
  {
    subheader: 'پشتیبانی',
    items: [

      {
        title: 'تیکت ها',
        path: paths.dashboard.ticket.root,
        icon: ICONS.ticket,
      },

    ],
  },
  /**
   * Management
   */
  {
    subheader: 'بررسی اصالت و اجازه‌ها',
    items: [

      {
        title: 'لیست کاربران',
        path: paths.dashboard.user.root,
        icon: ICONS.user,
      },
      {
        title: 'لیست ادمین ها',
        path: paths.dashboard.admin.root,
        icon: ICONS.admin,
      },

    ],
  },

];
