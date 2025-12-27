import { z as zod } from 'zod';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Card from '@mui/material/Card';
import Grid from '@mui/material/Unstable_Grid2';
import { Stack, Button, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { convertToJalaliDate } from 'src/utils/format-time';

import { Image } from 'src/components/image';
import { Form } from 'src/components/hook-form';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string().min(1, { message: 'نام اجباری است!' }),
    slug: zod.string().min(1, { message: 'نام انگلیسی اجباری است!' }),
    ordering: zod.number().min(0, { message: 'ترتیب اجباری است!' }),

  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.name || '',
      cover: currentItem?.cover || '',
      slug: currentItem?.slug || '',
      ordering: currentItem?.order || '',

    }),
    [currentItem]
  );

  const methods = useForm({
    mode: 'onSubmit',
    resolver: zodResolver(NewUserSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  useEffect(() => {
    if (isEdit && currentItem) {
      reset(defaultValues);
    }
    if (!isEdit) {
      reset(defaultValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEdit, currentItem]);

  const onSubmit = handleSubmit(async (data) => {

  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={5}>
          <Grid xs={12} md={12}>
            <Typography
              component={Link}
              to={paths.dashboard.user.edit(currentItem?.user?.id || "")}
              sx={{
                color: (theme) => theme?.palette?.text?.primary,
                textDecoration: "none",
                fontSize: 14,
              }}
            >
              کاربر : {currentItem?.user?.username || ""}
            </Typography>
          </Grid>


          <Grid xs={12} md={12}>
            <Typography>
              تیتر : {currentItem?.title || ""}
            </Typography>
          </Grid>


          <Grid xs={12} md={12}>
            <Typography
              component={Link}
              to={paths.dashboard.video.edit(currentItem?.video?.id || "")}
              sx={{
                color: (theme) => theme?.palette?.text?.primary,
                textDecoration: "none",
                fontSize: 14,
              }}
            >
              برنامه : {currentItem?.video?.title || ""}
            </Typography>
          </Grid>

          <Grid xs={12} md={12}>
            <Typography>
              زمان ارسال : {currentItem?.createdAt && convertToJalaliDate(currentItem?.createdAt, true) || ""}
            </Typography>
          </Grid>


          <Grid xs={12} md={12}>
            <Stack gap={2}>
              <Typography>
                فایل :
              </Typography>

              <Image
                src={currentItem?.fileUrl || currentItem?.file || ""}
                sx={{
                  maxWidth: "400px"
                }}
              />

            </Stack>
          </Grid>

          <Button
            component={Link}
            to={paths.dashboard.ugc.root}
            variant='contained'
            sx={{
              mb: 2,
              ml: "auto",
              mr: 2
            }}
          >
            بازگشت به لیست
          </Button>







          {/* 
          <Grid xs={12} md={12}>
            <Field.Upload name="videoFile" label="ویدیو" accept={'video/*'} />
          </Grid> */}

        </Grid>
      </Card>
    </Form >
  );
}
