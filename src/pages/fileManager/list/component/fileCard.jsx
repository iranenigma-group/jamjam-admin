/* eslint-disable jsx-a11y/media-has-caption */


// ----------------------------------------------------------------------

import { Link } from "react-router-dom";
import { useMemo, useState } from "react";

import { Box, Card, Stack, alpha, styled, Button, Tooltip, Typography, CardContent } from "@mui/material";

import { paths } from "src/routes/paths";
import { RouterLink } from "src/routes/components";

import { useBoolean } from "src/hooks/use-boolean";
import { useResponsive } from "src/hooks/use-responsive";

import { findFileTypeByUrl } from "src/utils/helper";
import { convertToJalaliDate } from "src/utils/format-time";

import { Image } from "src/components/image";
import { Iconify } from "src/components/iconify";
import { ConfirmDialog } from "src/components/custom-dialog";

const OverlayStyle = styled('div')(({ theme }) => ({
  top: 0,
  zIndex: 1,
  width: '100%',
  height: '100%',
  position: 'absolute',
  backgroundColor: alpha(theme.palette.grey[900], 0.8),
}));

// ----------------------------------------------------------------------

// FileCard.propTypes = {
//   post: PropTypes.object.isRequired,
//   index: PropTypes.number,
//   showFooter: PropTypes.bool,
//   showPreview: PropTypes.func,
// };

export default function FileCard({
  post,
  index,
  showFooter,
  showPreview,
  setFile,
  clickable,
  onClick,
  clicked,
  doubleClick = () => null,
  onDelete = () => null,
}) {

  const [isPlaying, setIsPlaying] = useState(false);


  const { id, fileUrl, fileName, fileAddressUrl, createdAt } = post;
  const confirm = useBoolean();

  const fileType = useMemo(() => findFileTypeByUrl(fileAddressUrl), [fileAddressUrl])


  return (
    <>
      <Card
        sx={{
          border: `2px solid ${clicked ? '#E32239' : 'transparent'}`
        }}
      >
        <Box
          sx={{
            position: 'relative',
          }}
          onClick={() => clickable ? onClick(post, index) : null}
          onDoubleClick={() => {
            onClick(post, index);
            doubleClick();
          }}
        >
          {/* <SvgIconStyle
            src="https://minimal-assets-api.vercel.app/assets/icons/shape-avatar.svg"
            sx={{
              width: 80,
              height: 36,
              zIndex: 9,
              bottom: -15,
              position: 'absolute',
              color: 'background.paper',
            }}
          />
          <Avatar
            alt={author.name}
            src={author.avatarUrl}
            sx={{
              left: 24,
              zIndex: 9,
              width: 32,
              height: 32,
              bottom: -16,
              position: 'absolute',
            }}
          /> */}
          <Box
            sx={{
              '&:hover + .fileCardHoverImage': {
                opacity: 1,
              }
            }}
          // onMouseEnter={handleMouseEnter}
          // onMouseLeave={handleMouseLeave}
          >
            <Tooltip title={fileName} placement="top" arrow color="error">
              {(() => {
                if (fileAddressUrl.search(".mp3") > -1) {
                  return (
                    <Image
                      alt="cover"
                      src="/images/musicThumb.jpg"
                      ratio="4/3"
                    />
                  )
                } if (fileType === "video") {
                  return (
                    <Box
                      sx={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >

                      <Iconify
                        icon="icon-park-outline:play"

                        width={55}
                        sx={{
                          position: "absolute",
                          zIndex: 10,
                        }}
                      />
                      <Box
                        component="video"
                        src={fileAddressUrl}
                        preload="none"
                        sx={{
                          width: "100%",
                          height: 181,
                          objectFit: "cover",
                        }}
                      // preload="none"
                      >
                        <source src={fileAddressUrl} />
                      </Box>
                    </Box>
                  )
                } if (fileAddressUrl.search(".apk") > -1) {
                  return (
                    <Image
                      alt="cover"
                      src="/images/apk-file.png"
                      ratio="4/3"
                    />
                  )
                }

                return (
                  <Image
                    alt="cover"
                    // src={`${STORAGE_LINK}/${path}`}
                    src={`${fileAddressUrl}`}
                    ratio="4/3"
                  />
                )

              })()}
            </Tooltip>

          </Box>

          {showFooter &&
            <Stack
              className='fileCardHoverImage'
              direction="row"
              alignItems="center"
              justifyContent="center"
              gap={1}
              sx={{
                width: "100%",
                height: "100%",
                // position: "absolute",
                // top: 0,
                // right: 0,
                // zIndex:9,
                // backgroundColor: "rgba(0,0,0,.4)",
                opacity: 1,
                p: 1
              }}
            >

              <Button
                variant="outlined"
                startIcon={<Iconify icon="tabler:trash" />}
                onClick={confirm.onTrue}
              >
                حذف
              </Button>

              <Button
                variant="outlined"
                color='info'
                startIcon={<Iconify icon="bx:show" />}
                onClick={() => showPreview(post)}
              >
                نمایش
              </Button>

              {/* <Stack sx={{
                  backgroundColor: "#fff",
                  borderRadius: 1,
                  cursor: "pointer",
                  p: .8,
                  '&:hover': {
                    backgroundColor: (theme) => theme.palette.error
                  }
                }}>
                  <Iconify icon={'solar:trash-bin-minimalistic-bold-duotone'} sx={{ fontSize: 25 }} />
                </Stack> */}
            </Stack>
          }




        </Box>

        {/* <PostContent title={title} view={view} comment={comment} share={share} createdAt={createdAt} id={id} /> */}
      </Card>
      < ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="حذف"
        content="آیا از حذف آیتم انتخاب شده مطمئن هستید؟"
        action={
          <Button variant="contained" color="error" onClick={onDelete} >
            حذف
          </Button >
        }
      />
    </>
  );
}

// ----------------------------------------------------------------------

// PostContent.propTypes = {
//   comment: PropTypes.number,
//   createdAt: PropTypes.string,
//   index: PropTypes.number,
//   share: PropTypes.number,
//   title: PropTypes.string,
//   view: PropTypes.number,
//   id: PropTypes.number,
// };

export function PostContent({ title, view, comment, share, createdAt, index, id }) {
  const isDesktop = useResponsive('up', 'md');

  // const linkTo = PATH_DASHBOARD.blog.view(paramCase(id?.toString() || ""));

  const latestPostLarge = index === 0;
  const latestPostSmall = index === 1 || index === 2;

  const POST_INFO = [
    { number: comment, icon: 'eva:message-circle-fill' },
    // { number: view, icon: 'eva:eye-fill' },
    // { number: share, icon: 'eva:share-fill' },
  ];

  return (
    <CardContent
      sx={{
        pt: 4.5,
        width: 1,
        ...((latestPostLarge || latestPostSmall) && {
          pt: 0,
          zIndex: 9,
          bottom: 0,
          position: 'absolute',
          color: 'common.white',
        }),
      }}
    >
      <Typography
        gutterBottom
        variant="caption"
        component="div"
        sx={{
          color: 'text.disabled',
          ...((latestPostLarge || latestPostSmall) && {
            opacity: 0.64,
            color: 'common.white',
          }),
        }}
      >
        {createdAt && convertToJalaliDate(createdAt)}
      </Typography>

      <Link to={paths.blog.edit(id)} color="inherit" component={RouterLink}>
        {/* <TextMaxLine variant={isDesktop && latestPostLarge ? 'h5' : 'subtitle2'} line={2} persistent> */}
        {title}
        {/* </TextMaxLine> */}
      </Link>

      <Stack
        flexWrap="wrap"
        direction="row"
        justifyContent="flex-end"
        sx={{
          mt: 3,
          color: 'text.disabled',
          ...((latestPostLarge || latestPostSmall) && {
            opacity: 0.64,
            color: 'common.white',
          }),
        }}
      >
        {/* {POST_INFO.map((info, index) => (
          <TextIconLabel
            key={index}
            icon={<Iconify icon={info.icon} sx={{ width: 16, height: 16, mr: 0.5 }} />}
            value={fShortenNumber(info.number)}
            sx={{ typography: 'caption', ml: index === 0 ? 0 : 1.5 }}
          />
        ))} */}
      </Stack>
    </CardContent>
  );
}
