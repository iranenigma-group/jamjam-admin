import { useAuthContext } from "../auth/hooks";

export const useHasAccess = (accessPermission) => {
  const { user } = useAuthContext();
  const userPermissions = user?.data?.role?.permission || [];

  return true

  // if (user?.data?.isSuperadmin) return true;
  //
  // if (typeof accessPermission === 'string') {
  //   return userPermissions?.some?.(permission =>
  //     `${permission?.model} ${permission?.action}` === accessPermission
  //   );
  // }
  //
  // if (Array.isArray(accessPermission)) {
  //   return userPermissions?.some?.(permission =>
  //     accessPermission.includes(`${permission?.model} ${permission?.action}`)
  //   );
  // }
  //
  // return false;
};
