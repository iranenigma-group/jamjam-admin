import { lazy } from 'react';

import { useHasAccess } from './utiles';

const Page403 = lazy(() => import('src/pages/error/403'));

const PermissionRoute = ({ element, permissions }) => {

  if (useHasAccess(permissions)) {
    return element;
  }

  return <Page403 />;
};

export default PermissionRoute;
