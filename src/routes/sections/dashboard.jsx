import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { DashboardLayout } from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

import { AuthGuard } from 'src/auth/guard';

// ----------------------------------------------------------------------

// Overview
const IndexPage = lazy(() => import('src/pages/dashboard'));

// Poster
const PosterListPage = lazy(() => import('src/pages/poster/list'));
const PosterCreatePage = lazy(() => import('src/pages/poster/create'));

// Admin
const AdminListPage = lazy(() => import('src/pages/admin/list'));
const AdminCreatePage = lazy(() => import('src/pages/admin/create'));

// File Manager
const FileManagerListPage = lazy(() => import('src/pages/fileManager/list'));

// Contact Us
const ContactUsListPage = lazy(() => import('src/pages/contactUs/list'));
const ContactUsCreatePage = lazy(() => import('src/pages/contactUs/create'));

// Slider
const SliderListPage = lazy(() => import('src/pages/slider/list'));
const SliderCreatePage = lazy(() => import('src/pages/slider/create'));

// UGC
const UgcListPage = lazy(() => import('src/pages/ugc/list'));
const UgcCreatePage = lazy(() => import('src/pages/ugc/create'));

// Feedback
const FeedbackListPage = lazy(() => import('src/pages/feedback/list'));
const FeedbackCreatePage = lazy(() => import('src/pages/feedback/create'));

// Ads
const AdsListPage = lazy(() => import('src/pages/ads/startAndEnd/list'));
const AdsCreatePage = lazy(() => import('src/pages/ads/startAndEnd/create'));

const MidrollListPage = lazy(() => import('src/pages/ads/midroll/list'));
const MidrollCreatePage = lazy(() => import('src/pages/ads/midroll/create'));

const PictureAdListPage = lazy(() => import('src/pages/ads/picture/list'));
const PictureAdCreatePage = lazy(() => import('src/pages/ads/picture/create'));

const MovingAdListPage = lazy(() => import('src/pages/ads/movingTextAd/list'));
const MovingAdCreatePage = lazy(() => import('src/pages/ads/movingTextAd/create'));

// Comment
const CommentListPage = lazy(() => import('src/pages/comment/list'));
const CommentCreatePage = lazy(() => import('src/pages/comment/create'));

// Video Card
const VideoCardListPage = lazy(() => import('src/pages/videoCard/list'));
const VideoCardCreatePage = lazy(() => import('src/pages/videoCard/create'));

// Live
const LivesListPage = lazy(() => import('src/pages/lives/list'));
const LivesCreatePage = lazy(() => import('src/pages/lives/create'));

// Question
const QuestionListPage = lazy(() => import('src/pages/quiz/question/list'));
const QuestionCreatePage = lazy(() => import('src/pages/quiz/question/create'));

// Question
const UserQuestionListPage = lazy(() => import('src/pages/quiz/userQuestionResult/list'));
const UserQuestionCreatePage = lazy(() => import('src/pages/quiz/userQuestionResult/create'));

// Single Quiz
const SingleQuizListPage = lazy(() => import('src/pages/quiz/singleQuiz/list'));
const SingleQuizCreatePage = lazy(() => import('src/pages/quiz/singleQuiz/create'));

// Serial Quiz
const SerialQuizListPage = lazy(() => import('src/pages/quiz/serialQuiz/list'));
const SerialQuizCreatePage = lazy(() => import('src/pages/quiz/serialQuiz/create'));

// MediaType
const MediaTypeListPage = lazy(() => import('src/pages/mediaType/list'));
const MediaTypeCreatePage = lazy(() => import('src/pages/mediaType/create'));

// Subtitle
const SubtitleListPage = lazy(() => import('src/pages/subtitle/list'));
const SubtitleCreatePage = lazy(() => import('src/pages/subtitle/create'));

// Person
const PersonListPage = lazy(() => import('src/pages/person/list'));
const PersonCreatePage = lazy(() => import('src/pages/person/create'));

// Social
const SocialListPage = lazy(() => import('src/pages/social/list'));
const SocialCreatePage = lazy(() => import('src/pages/social/create'));

// Season
const SeasonListPage = lazy(() => import('src/pages/season/list'));
const SeasonCreatePage = lazy(() => import('src/pages/season/create'));

// Genre
const GenreListPage = lazy(() => import('src/pages/genre/list'));
const GenreCreatePage = lazy(() => import('src/pages/genre/create'));

// Video
const VideoListPage = lazy(() => import('src/pages/video/list'));
const VideoCreatePage = lazy(() => import('src/pages/video/create'));

// OBJECTS
const ObjectListPage = lazy(() => import('src/pages/objects/list'));
const ObjectsCreatePage = lazy(() => import('src/pages/objects/create'));

// Ticket
const TicketListPage = lazy(() => import('src/pages/ticket/list'));
const TicketCreatePage = lazy(() => import('src/pages/ticket/create'));
const TicketChatPage = lazy(() => import('src/pages/ticket/chat'));
// const TicketChatPage = lazy(() => import('src/pages/dashboard/chat'));

// User
const UserListPage = lazy(() => import('src/pages/users/list'));
const UserCreatePage = lazy(() => import('src/pages/users/create'));


// ----------------------------------------------------------------------

const layoutContent = (
  <DashboardLayout>
    <Suspense fallback={<LoadingScreen />}>
      <Outlet />
    </Suspense>
  </DashboardLayout>
);

export const dashboardRoutes = [
  {
    path: 'dashboard',
    element: <AuthGuard>{layoutContent}</AuthGuard>,
    children: [
      { element: <IndexPage />, index: true },

      {
        path: 'poster',
        children: [
          { element: <PosterListPage />, index: true },
          { path: 'list', element: <PosterListPage /> },
          { path: 'new', element: <PosterCreatePage /> },
          { path: 'edit/:id', element: <PosterCreatePage /> },
        ],
      },

      {
        path: 'file_manager',
        children: [
          { element: <FileManagerListPage />, index: true },
          { path: 'list', element: <FileManagerListPage /> },
          // { path: 'new', element: <SliderCreatePage /> },
          // { path: 'edit/:id', element: <SliderCreatePage /> },
        ],
      },

      {
        path: 'slider',
        children: [
          { element: <SliderListPage />, index: true },
          { path: 'list', element: <SliderListPage /> },
          { path: 'new', element: <SliderCreatePage /> },
          { path: 'edit/:id', element: <SliderCreatePage /> },
          { path: 'show/:id', element: <SliderCreatePage /> },
        ],
      },

      {
        path: 'feedback',
        children: [
          { element: <FeedbackListPage />, index: true },
          { path: 'list', element: <FeedbackListPage /> },
          { path: 'new', element: <FeedbackCreatePage /> },
          { path: 'edit/:id', element: <FeedbackCreatePage /> },
          { path: 'show/:id', element: <FeedbackCreatePage /> },
        ],
      },

      {
        path: 'ugc',
        children: [
          { element: <UgcListPage />, index: true },
          { path: 'list', element: <UgcListPage /> },
          { path: 'new', element: <UgcCreatePage /> },
          { path: 'edit/:id', element: <UgcCreatePage /> },
          { path: 'show/:id', element: <UgcCreatePage /> },
        ],
      },

      {
        path: 'ad',
        children: [
          { element: <AdsListPage />, index: true },
          { path: 'list', element: <AdsListPage /> },
          { path: 'new', element: <AdsCreatePage /> },
          { path: 'edit/:id', element: <AdsCreatePage /> },
          { path: 'show/:id', element: <AdsCreatePage /> },
        ],
      },

      {
        path: 'midroll',
        children: [
          { element: <MidrollListPage />, index: true },
          { path: 'list', element: <MidrollListPage /> },
          { path: 'new', element: <MidrollCreatePage /> },
          { path: 'edit/:id', element: <MidrollCreatePage /> },
          { path: 'show/:id', element: <MidrollCreatePage /> },
        ],
      },

      {
        path: 'picture_ad',
        children: [
          { element: <PictureAdListPage />, index: true },
          { path: 'list', element: <PictureAdListPage /> },
          { path: 'new', element: <PictureAdCreatePage /> },
          { path: 'edit/:id', element: <PictureAdCreatePage /> },
          { path: 'show/:id', element: <PictureAdCreatePage /> },
        ],
      },

      {
        path: 'moving_ad',
        children: [
          { element: <MovingAdListPage />, index: true },
          { path: 'list', element: <MovingAdListPage /> },
          { path: 'new', element: <MovingAdCreatePage /> },
          { path: 'edit/:id', element: <MovingAdCreatePage /> },
          { path: 'show/:id', element: <MovingAdCreatePage /> },
        ],
      },

      {
        path: 'comment',
        children: [
          { element: <CommentListPage />, index: true },
          { path: 'list', element: <CommentListPage /> },
          { path: 'new', element: <CommentCreatePage /> },
          { path: 'edit/:id', element: <CommentCreatePage /> },
          { path: 'show/:id', element: <CommentCreatePage /> },
        ],
      },

      {
        path: 'card',
        children: [
          { element: <VideoCardListPage />, index: true },
          { path: 'list', element: <VideoCardListPage /> },
          { path: 'new', element: <VideoCardCreatePage /> },
          { path: 'edit/:id', element: <VideoCardCreatePage /> },
          { path: 'show/:id', element: <VideoCardCreatePage /> },
        ],
      },

      {
        path: 'live',
        children: [
          { element: <LivesListPage />, index: true },
          { path: 'list', element: <LivesListPage /> },
          { path: 'new', element: <LivesCreatePage /> },
          { path: 'edit/:id', element: <LivesCreatePage /> },
          { path: 'show/:id', element: <LivesCreatePage /> },
        ],
      },

      {
        path: 'question',
        children: [
          { element: <QuestionListPage />, index: true },
          { path: 'list', element: <QuestionListPage /> },
          { path: 'new', element: <QuestionCreatePage /> },
          { path: 'edit/:id', element: <QuestionCreatePage /> },
          { path: 'show/:id', element: <QuestionCreatePage /> },
        ],
      },

      {
        path: 'quiz_result',
        children: [
          { element: <UserQuestionListPage />, index: true },
          { path: 'list', element: <UserQuestionListPage /> },
          { path: 'new', element: <UserQuestionCreatePage /> },
          { path: 'edit/:id', element: <UserQuestionCreatePage /> },
          { path: 'show/:id', element: <UserQuestionCreatePage /> },
        ],
      },

      {
        path: 'single_quiz',
        children: [
          { element: <SingleQuizListPage />, index: true },
          { path: 'list', element: <SingleQuizListPage /> },
          { path: 'new', element: <SingleQuizCreatePage /> },
          { path: 'edit/:id', element: <SingleQuizCreatePage /> },
          { path: 'show/:id', element: <SingleQuizCreatePage /> },
        ],
      },
      {
        path: 'serial_quiz',
        children: [
          { element: <SerialQuizListPage />, index: true },
          { path: 'list', element: <SerialQuizListPage /> },
          { path: 'new', element: <SerialQuizCreatePage /> },
          { path: 'edit/:id', element: <SerialQuizCreatePage /> },
          { path: 'show/:id', element: <SerialQuizCreatePage /> },
        ],
      },

      {
        path: 'contact-us',
        children: [
          { element: <ContactUsListPage />, index: true },
          { path: 'list', element: <ContactUsListPage /> },
          { path: 'new', element: <ContactUsCreatePage /> },
          { path: 'edit/:id', element: <ContactUsCreatePage /> },
          { path: 'show/:id', element: <ContactUsCreatePage /> },
        ],
      },

      {
        path: 'mediaType',
        children: [
          { element: <MediaTypeListPage />, index: true },
          { path: 'list', element: <MediaTypeListPage /> },
          { path: 'new', element: <MediaTypeCreatePage /> },
          { path: 'edit/:id', element: <MediaTypeCreatePage /> },
        ],
      },

      {
        path: 'subtitle',
        children: [
          { element: <SubtitleListPage />, index: true },
          { path: 'list', element: <SubtitleListPage /> },
          { path: 'new', element: <SubtitleCreatePage /> },
          { path: 'edit/:id', element: <SubtitleCreatePage /> },
        ],
      },

      {
        path: 'season',
        children: [
          { element: <SeasonListPage />, index: true },
          { path: 'list', element: <SeasonListPage /> },
          { path: 'new', element: <SeasonCreatePage /> },
          { path: 'edit/:id', element: <SeasonCreatePage /> },
        ],
      },

      {
        path: 'genre',
        children: [
          { element: <GenreListPage />, index: true },
          { path: 'list', element: <GenreListPage /> },
          { path: 'new', element: <GenreCreatePage /> },
          { path: 'edit/:id', element: <GenreCreatePage /> },
        ],
      },

      {
        path: 'person',
        children: [
          { element: <PersonListPage />, index: true },
          { path: 'list', element: <PersonListPage /> },
          { path: 'new', element: <PersonCreatePage /> },
          { path: 'edit/:id', element: <PersonCreatePage /> },
        ],
      },

      {
        path: 'video',
        children: [
          { element: <VideoListPage />, index: true },
          { path: 'list', element: <VideoListPage /> },
          { path: 'new', element: <VideoCreatePage /> },
          { path: 'edit/:id', element: <VideoCreatePage /> },
        ],
      },
      {
        path: 'social',
        children: [
          { element: <SocialListPage />, index: true },
          { path: 'list', element: <SocialListPage /> },
          { path: 'new', element: <SocialCreatePage /> },
          { path: 'edit/:id', element: <SocialCreatePage /> },
        ],
      },

      {
        path: 'objects',
        children: [
          { element: <ObjectListPage />, index: true },
          { path: 'list', element: <ObjectListPage /> },
          { path: 'new', element: <ObjectsCreatePage /> },
          { path: 'edit/:id', element: <ObjectsCreatePage /> },
        ],
      },


      {
        path: 'ticket',
        children: [
          { element: <TicketListPage />, index: true },
          { path: 'list', element: <TicketListPage /> },
          { path: 'new', element: <TicketCreatePage /> },
          { path: 'edit/:id', element: <TicketCreatePage /> },
          { path: 'show/:id', element: <TicketChatPage /> },
        ],
      },


      {
        path: 'user',
        children: [
          { element: <UserListPage />, index: true },
          { path: 'list', element: <UserListPage /> },
          { path: 'new', element: <UserCreatePage /> },
          { path: 'edit/:id', element: <UserCreatePage /> },
        ],
      },
      {
        path: 'admin',
        children: [
          { element: <AdminListPage />, index: true },
          { path: 'list', element: <AdminListPage /> },
          { path: 'new', element: <AdminCreatePage /> },
          { path: 'edit/:id', element: <AdminCreatePage /> },
        ],
      },

    ],
  },
];
