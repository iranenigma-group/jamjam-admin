import { paramCase } from 'src/utils/change-case';

import { _id, _postTitles } from 'src/_mock/assets';

// ----------------------------------------------------------------------

const MOCK_ID = _id[1];

const MOCK_TITLE = _postTitles[2];

const ROOTS = {
  AUTH: '/auth',
  AUTH_DEMO: '/auth-demo',
  DASHBOARD: '/dashboard',
};

// ----------------------------------------------------------------------

export const paths = {
  comingSoon: '/coming-soon',
  maintenance: '/maintenance',
  pricing: '/pricing',
  payment: '/payment',
  about: '/about-us',
  contact: '/contact-us',
  faqs: '/faqs',
  page403: '/error/403',
  page404: '/error/404',
  page500: '/error/500',
  components: '/components',
  docs: 'https://docs.minimals.cc',
  changelog: 'https://docs.minimals.cc/changelog',
  zoneStore: 'https://mui.com/store/items/zone-landing-page/',
  minimalStore: 'https://mui.com/store/items/minimal-dashboard/',
  freeUI: 'https://mui.com/store/items/minimal-dashboard-free/',
  figma: 'https://www.figma.com/design/cAPz4pYPtQEXivqe11EcDE/%5BPreview%5D-Minimal-Web.v6.0.0',
  product: {
    root: `/product`,
    checkout: `/product/checkout`,
    details: (id) => `/product/${id}`,
    demo: { details: `/product/${MOCK_ID}` },
  },
  post: {
    root: `/post`,
    details: (title) => `/post/${paramCase(title)}`,
    demo: { details: `/post/${paramCase(MOCK_TITLE)}` },
  },
  // AUTH
  auth: {
    amplify: {
      signIn: `${ROOTS.AUTH}/amplify/sign-in`,
      verify: `${ROOTS.AUTH}/amplify/verify`,
      signUp: `${ROOTS.AUTH}/amplify/sign-up`,
      updatePassword: `${ROOTS.AUTH}/amplify/update-password`,
      resetPassword: `${ROOTS.AUTH}/amplify/reset-password`,
    },
    jwt: {
      signIn: `${ROOTS.AUTH}/sign-in`,
      signUp: `${ROOTS.AUTH}/sign-up`,
    },
    firebase: {
      signIn: `${ROOTS.AUTH}/firebase/sign-in`,
      verify: `${ROOTS.AUTH}/firebase/verify`,
      signUp: `${ROOTS.AUTH}/firebase/sign-up`,
      resetPassword: `${ROOTS.AUTH}/firebase/reset-password`,
    },
    auth0: {
      signIn: `${ROOTS.AUTH}/auth0/sign-in`,
    },
    supabase: {
      signIn: `${ROOTS.AUTH}/supabase/sign-in`,
      verify: `${ROOTS.AUTH}/supabase/verify`,
      signUp: `${ROOTS.AUTH}/supabase/sign-up`,
      updatePassword: `${ROOTS.AUTH}/supabase/update-password`,
      resetPassword: `${ROOTS.AUTH}/supabase/reset-password`,
    },
  },
  authDemo: {
    split: {
      signIn: `${ROOTS.AUTH_DEMO}/split/sign-in`,
      signUp: `${ROOTS.AUTH_DEMO}/split/sign-up`,
      resetPassword: `${ROOTS.AUTH_DEMO}/split/reset-password`,
      updatePassword: `${ROOTS.AUTH_DEMO}/split/update-password`,
      verify: `${ROOTS.AUTH_DEMO}/split/verify`,
    },
    centered: {
      signIn: `${ROOTS.AUTH_DEMO}/centered/sign-in`,
      signUp: `${ROOTS.AUTH_DEMO}/centered/sign-up`,
      resetPassword: `${ROOTS.AUTH_DEMO}/centered/reset-password`,
      updatePassword: `${ROOTS.AUTH_DEMO}/centered/update-password`,
      verify: `${ROOTS.AUTH_DEMO}/centered/verify`,
    },
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    mail: `${ROOTS.DASHBOARD}/mail`,
    chat: `${ROOTS.DASHBOARD}/chat`,
    blank: `${ROOTS.DASHBOARD}/blank`,
    kanban: `${ROOTS.DASHBOARD}/kanban`,
    calendar: `${ROOTS.DASHBOARD}/calendar`,
    // fileManager: `${ROOTS.DASHBOARD}/file-manager`,
    permission: `${ROOTS.DASHBOARD}/permission`,
    general: {
      app: `${ROOTS.DASHBOARD}/app`,
      ecommerce: `${ROOTS.DASHBOARD}/ecommerce`,
      analytics: `${ROOTS.DASHBOARD}/analytics`,
      banking: `${ROOTS.DASHBOARD}/banking`,
      booking: `${ROOTS.DASHBOARD}/booking`,
      file: `${ROOTS.DASHBOARD}/file`,
      course: `${ROOTS.DASHBOARD}/course`,
    },
    objects: {
      root: `${ROOTS.DASHBOARD}/objects`,
      new: `${ROOTS.DASHBOARD}/objects/new`,
      list: `${ROOTS.DASHBOARD}/objects/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/objects/edit/${id}`,
    },
    video: {
      root: `${ROOTS.DASHBOARD}/video`,
      new: `${ROOTS.DASHBOARD}/video/new`,
      list: `${ROOTS.DASHBOARD}/video/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/video/edit/${id}`,
    },
    person: {
      root: `${ROOTS.DASHBOARD}/person`,
      new: `${ROOTS.DASHBOARD}/person/new`,
      list: `${ROOTS.DASHBOARD}/person/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/person/edit/${id}`,
    },
    subtitle: {
      root: `${ROOTS.DASHBOARD}/subtitle`,
      new: `${ROOTS.DASHBOARD}/subtitle/new`,
      list: `${ROOTS.DASHBOARD}/subtitle/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/subtitle/edit/${id}`,
    },
    season: {
      root: `${ROOTS.DASHBOARD}/season`,
      new: `${ROOTS.DASHBOARD}/season/new`,
      list: `${ROOTS.DASHBOARD}/season/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/season/edit/${id}`,
    },
    genre: {
      root: `${ROOTS.DASHBOARD}/genre`,
      new: `${ROOTS.DASHBOARD}/genre/new`,
      list: `${ROOTS.DASHBOARD}/genre/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/genre/edit/${id}`,
    },
    slider: {
      root: `${ROOTS.DASHBOARD}/slider`,
      new: `${ROOTS.DASHBOARD}/slider/new`,
      list: `${ROOTS.DASHBOARD}/slider/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/slider/edit/${id}`,
    },
    ads: {
      root: `${ROOTS.DASHBOARD}/ad`,
      new: `${ROOTS.DASHBOARD}/ad/new`,
      list: `${ROOTS.DASHBOARD}/ad/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/ad/edit/${id}`,

    },
    question: {
      root: `${ROOTS.DASHBOARD}/question`,
      new: `${ROOTS.DASHBOARD}/question/new`,
      list: `${ROOTS.DASHBOARD}/question/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/question/edit/${id}`,
    },
    userQuestion: {
      root: `${ROOTS.DASHBOARD}/quiz_result`,
      new: `${ROOTS.DASHBOARD}/quiz_result/new`,
      list: `${ROOTS.DASHBOARD}/quiz_result/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/quiz_result/edit/${id}`,
    },
    singleQuiz: {
      root: `${ROOTS.DASHBOARD}/single_quiz`,
      new: `${ROOTS.DASHBOARD}/single_quiz/new`,
      list: `${ROOTS.DASHBOARD}/single_quiz/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/single_quiz/edit/${id}`,
    },
    serialQuiz: {
      root: `${ROOTS.DASHBOARD}/serial_quiz`,
      new: `${ROOTS.DASHBOARD}/serial_quiz/new`,
      list: `${ROOTS.DASHBOARD}/serial_quiz/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/serial_quiz/edit/${id}`,
    },
    midroll: {
      root: `${ROOTS.DASHBOARD}/midroll`,
      new: `${ROOTS.DASHBOARD}/midroll/new`,
      list: `${ROOTS.DASHBOARD}/midroll/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/midroll/edit/${id}`,
    },
    movingAd: {
      root: `${ROOTS.DASHBOARD}/moving_ad`,
      new: `${ROOTS.DASHBOARD}/moving_ad/new`,
      list: `${ROOTS.DASHBOARD}/moving_ad/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/moving_ad/edit/${id}`,
    },
    pictureAd: {
      root: `${ROOTS.DASHBOARD}/picture_ad`,
      new: `${ROOTS.DASHBOARD}/picture_ad/new`,
      list: `${ROOTS.DASHBOARD}/picture_ad/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/picture_ad/edit/${id}`,
    },
    comment: {
      root: `${ROOTS.DASHBOARD}/comment`,
      new: `${ROOTS.DASHBOARD}/comment/new`,
      list: `${ROOTS.DASHBOARD}/comment/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/comment/edit/${id}`,
    },
    videoCard: {
      root: `${ROOTS.DASHBOARD}/card`,
      new: `${ROOTS.DASHBOARD}/card/new`,
      list: `${ROOTS.DASHBOARD}/card/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/card/edit/${id}`,
    },
    live: {
      root: `${ROOTS.DASHBOARD}/live`,
      new: `${ROOTS.DASHBOARD}/live/new`,
      list: `${ROOTS.DASHBOARD}/live/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/live/edit/${id}`,
    },
    contactUs: {
      root: `${ROOTS.DASHBOARD}/contact-us`,
      new: `${ROOTS.DASHBOARD}/contact-us/new`,
      list: `${ROOTS.DASHBOARD}/contact-us/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/contact-us/edit/${id}`,
      show: (id) => `${ROOTS.DASHBOARD}/contact-us/show/${id}`,
    },
    ugc: {
      root: `${ROOTS.DASHBOARD}/ugc`,
      new: `${ROOTS.DASHBOARD}/ugc/new`,
      list: `${ROOTS.DASHBOARD}/ugc/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/ugc/edit/${id}`,
      show: (id) => `${ROOTS.DASHBOARD}/ugc/show/${id}`,
    },
    feedback: {
      root: `${ROOTS.DASHBOARD}/feedback`,
      new: `${ROOTS.DASHBOARD}/feedback/new`,
      list: `${ROOTS.DASHBOARD}/feedback/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/feedback/edit/${id}`,
      show: (id) => `${ROOTS.DASHBOARD}/feedback/show/${id}`,
    },
    mediaType: {
      root: `${ROOTS.DASHBOARD}/mediaType`,
      new: `${ROOTS.DASHBOARD}/mediaType/new`,
      list: `${ROOTS.DASHBOARD}/mediaType/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/mediaType/edit/${id}`,
    },
    user: {
      root: `${ROOTS.DASHBOARD}/user`,
      new: `${ROOTS.DASHBOARD}/user/new`,
      list: `${ROOTS.DASHBOARD}/user/list`,
      cards: `${ROOTS.DASHBOARD}/user/cards`,
      profile: `${ROOTS.DASHBOARD}/user/profile`,
      account: `${ROOTS.DASHBOARD}/user/account`,
      edit: (id) => `${ROOTS.DASHBOARD}/user/edit/${id}`,
      demo: {
        edit: `${ROOTS.DASHBOARD}/user/${MOCK_ID}/edit`,
      },
    },
    fileManager: {
      root: `${ROOTS.DASHBOARD}/file_manager`,
      new: `${ROOTS.DASHBOARD}/file_manager/new`,
      list: `${ROOTS.DASHBOARD}/file_manager/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/file_manager/edit/${id}`,
    },
    admin: {
      root: `${ROOTS.DASHBOARD}/admin`,
      new: `${ROOTS.DASHBOARD}/admin/new`,
      list: `${ROOTS.DASHBOARD}/admin/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/admin/edit/${id}`,
    },
    social: {
      root: `${ROOTS.DASHBOARD}/social`,
      new: `${ROOTS.DASHBOARD}/social/new`,
      list: `${ROOTS.DASHBOARD}/social/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/social/edit/${id}`,
    },
    poster: {
      root: `${ROOTS.DASHBOARD}/poster`,
      new: `${ROOTS.DASHBOARD}/poster/new`,
      list: `${ROOTS.DASHBOARD}/poster/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/poster/edit/${id}`,
    },
    ticket: {
      root: `${ROOTS.DASHBOARD}/ticket`,
      new: `${ROOTS.DASHBOARD}/ticket/new`,
      list: `${ROOTS.DASHBOARD}/ticket/list`,
      edit: (id) => `${ROOTS.DASHBOARD}/ticket/edit/${id}`,
      show: (id) => `${ROOTS.DASHBOARD}/ticket/show/${id}`,
    },
    product: {
      root: `${ROOTS.DASHBOARD}/product`,
      new: `${ROOTS.DASHBOARD}/product/new`,
      details: (id) => `${ROOTS.DASHBOARD}/product/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/product/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/product/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/product/${MOCK_ID}/edit`,
      },
    },
    invoice: {
      root: `${ROOTS.DASHBOARD}/invoice`,
      new: `${ROOTS.DASHBOARD}/invoice/new`,
      details: (id) => `${ROOTS.DASHBOARD}/invoice/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/invoice/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/invoice/${MOCK_ID}/edit`,
      },
    },
    post: {
      root: `${ROOTS.DASHBOARD}/post`,
      new: `${ROOTS.DASHBOARD}/post/new`,
      details: (title) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}`,
      edit: (title) => `${ROOTS.DASHBOARD}/post/${paramCase(title)}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}`,
        edit: `${ROOTS.DASHBOARD}/post/${paramCase(MOCK_TITLE)}/edit`,
      },
    },
    order: {
      root: `${ROOTS.DASHBOARD}/order`,
      details: (id) => `${ROOTS.DASHBOARD}/order/${id}`,
      demo: {
        details: `${ROOTS.DASHBOARD}/order/${MOCK_ID}`,
      },
    },
    job: {
      root: `${ROOTS.DASHBOARD}/job`,
      new: `${ROOTS.DASHBOARD}/job/new`,
      details: (id) => `${ROOTS.DASHBOARD}/job/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/job/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/job/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/job/${MOCK_ID}/edit`,
      },
    },
    tour: {
      root: `${ROOTS.DASHBOARD}/tour`,
      new: `${ROOTS.DASHBOARD}/tour/new`,
      details: (id) => `${ROOTS.DASHBOARD}/tour/${id}`,
      edit: (id) => `${ROOTS.DASHBOARD}/tour/${id}/edit`,
      demo: {
        details: `${ROOTS.DASHBOARD}/tour/${MOCK_ID}`,
        edit: `${ROOTS.DASHBOARD}/tour/${MOCK_ID}/edit`,
      },
    },
  },
};
