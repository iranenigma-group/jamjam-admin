/* eslint-disable no-restricted-syntax */
/* eslint-disable import/no-cycle */
/* eslint-disable prefer-promise-reject-errors */
import axios from 'axios';
import { toast } from 'sonner';

import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

// import { STORAGE_KEY } from 'src/auth/context/jwt';

// ----------------------------------------------------------------------

const axiosInstance = axios.create({ baseURL: CONFIG.site.serverUrl });

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        localStorage.removeItem("jwt_access_token");

        window.location.href = `${paths.auth.jwt.signIn}?returnTo=${encodeURIComponent(window.location.pathname)}`;
      }

      if (status !== 404) {
        const messages = [];


        if (typeof error?.response?.data === 'object') {
          for (const key in error?.response?.data) {
            if (typeof error?.response?.data[key] === 'string') {
              messages.push(error?.response?.data[key]);
              toast.error(`${key} ${error?.response?.data[key]}`, {
                style: { whiteSpace: 'pre-line' } // to make \n work in toast
              });
            }
          }
        }

        // fallback message
        if (messages.length === 0) {
          messages.push('درخواست نامعتبر است.');
        }

        // toast.error(messages.join('\n'), {
        //   style: { whiteSpace: 'pre-line' } // to make \n work in toast
        // });
      }

      return Promise.reject(error.response.data || error);
    }

    return Promise.reject('Something went wrong!');
  }
);

export default axiosInstance;

// ----------------------------------------------------------------------

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await axiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

// ----------------------------------------------------------------------

export const endpoints = {
  chat: '/api/chat',
  kanban: '/api/kanban',
  calendar: '/api/calendar',
  auth: {
    me: '/api/admin/me',
    signIn: '/api/admin/login',
    signUp: '/api/auth/sign-up',
  },
  user: {
    list: '/api/admin/users',
    new: '/api/admin/users',
  },
  admin: {
    list: '/api/admin',
    new: '/api/admin',
  },
  social: {
    list: '/api/admin/social',
    new: '/api/admin/social',
  },
  poster: {
    list: '/api/admin/posters',
    new: '/api/admin/posters',
  },
  objects: {
    list: '/api/admin/objects',
    new: '/api/admin/objects',
  },
  video: {
    list: '/api/admin/videos',
    new: '/api/admin/videos',
  },
  person: {
    list: '/api/admin/persons',
    new: '/api/admin/persons',
  },
  season: {
    list: '/api/admin/seasons',
    new: '/api/admin/seasons',
  },
  genre: {
    list: '/api/admin/genres',
    new: '/api/admin/genres',
  },
  slider: {
    list: '/api/admin/sliders',
    new: '/api/admin/sliders',
  },
  ads: {
    list: '/api/admin/ads',
    new: '/api/admin/ads',
  },
  midroll: {
    list: '/api/admin/midrolls',
    new: '/api/admin/midrolls',
  },
  pictureAd: {
    list: '/api/admin/pictureads',
    new: '/api/admin/pictureads',
  },
  movingAd: {
    list: '/api/admin/movingads',
    new: '/api/admin/movingads',
  },
  comment: {
    list: '/api/admin/comments',
    new: '/api/admin/comments',
  },
  videoCard: {
    list: '/api/admin/cards',
    new: '/api/admin/cards',
  },
  ugc: {
    list: '/api/admin/ugc',
    new: '/api/admin/ugc',
  },
  feedback: {
    list: '/api/admin/feedback',
    new: '/api/admin/feedback',
  },
  contactUs: {
    list: '/api/admin/contactus',
    new: '/api/admin/contactus',
  },
  subtitle: {
    list: '/api/admin/subtitles',
    new: '/api/admin/subtitles',
  },
  mediatypes: {
    list: '/api/admin/mediatypes',
    new: '/api/admin/mediatypes',
  },
  live: {
    list: '/api/admin/liveindexes',
    new: '/api/admin/liveindexes',
  },
  question: {
    list: '/api/admin/questions',
    new: '/api/admin/questions',

    userquestions: {
      list: '/api/admin/userquestions',
      new: '/api/admin/userquestions',
    }
  },
  quiz: {
    list: '/api/admin/quizzes',
    new: '/api/admin/quizzes',
  },
  serializedQuiz: {
    list: '/api/admin/serialized_quizzes',
    new: '/api/admin/serialized_quizzes',
  },
  fileManager: {
    list: '/api/admin/filemanager',
    new: '/api/admin/filemanager',
  },
  ticket: {
    list: '/api/admin/tickets',
    new: '/api/admin/tickets',

    messages: {
      list: '/api/admin/ticket/comments',
      new: '/api/admin/ticket/comments',
    }
  },
  mail: {
    list: '/api/mail/list',
    details: '/api/mail/details',
    labels: '/api/mail/labels',
  },
  post: {
    list: '/api/post/list',
    details: '/api/post/details',
    latest: '/api/post/latest',
    search: '/api/post/search',
  },
  product: {
    list: '/api/product/list',
    details: '/api/product/details',
    search: '/api/product/search',
  },
};
