import { useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import ListItemText from '@mui/material/ListItemText';

import { useResponsive } from 'src/hooks/use-responsive';

import { fToNow } from 'src/utils/format-time';

import { usePopover } from 'src/components/custom-popover';

import { ChatHeaderSkeleton } from './chat-skeleton';

// ----------------------------------------------------------------------

export function ChatHeaderDetail({ collapseNav, chatData, participants, loading }) {
  const popover = usePopover();

  const lgUp = useResponsive('up', 'lg');

  const group = participants.length > 1;

  const singleParticipant = participants[0];

  const { collapseDesktop, onCollapseDesktop, onOpenMobile } = collapseNav;

  const handleToggleNav = useCallback(() => {
    if (lgUp) {
      onCollapseDesktop();
    } else {
      onOpenMobile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lgUp]);

  // const renderGroup = (
  //   <AvatarGroup max={3} sx={{ [`& .${avatarGroupClasses.avatar}`]: { width: 32, height: 32 } }}>
  //     {participants.map((participant) => (
  //       <Avatar key={participant.id} alt={participant.name} src={participant.avatarUrl} />
  //     ))}
  //   </AvatarGroup>
  // );

  const renderSingle = (
    <Stack direction="row" alignItems="center" spacing={2}>

      <Badge
        variant={singleParticipant?.status}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Avatar src={singleParticipant?.username} alt={singleParticipant?.firstName && (`${singleParticipant?.firstName} ${singleParticipant?.lastName}`) || singleParticipant?.username} />
      </Badge>

      <ListItemText
        primary={(singleParticipant?.firstName && (`${singleParticipant?.firstName} ${singleParticipant?.lastName}`)) || singleParticipant?.username}
        secondary={
          singleParticipant?.status === 'offline'
            ? fToNow(singleParticipant?.lastActivity)
            : singleParticipant?.status
        }
        secondaryTypographyProps={{
          component: 'span',
          ...(singleParticipant?.status !== 'offline' && { textTransform: 'capitalize' }),
        }}
      />
    </Stack>
  );

  if (loading) {
    return <ChatHeaderSkeleton />;
  }

  return (
    <>

      {renderSingle}

      {/* <Stack direction="row" flexGrow={1} justifyContent="flex-end">
        {chatData?.title}
      </Stack> */}

    </>
  );
}
