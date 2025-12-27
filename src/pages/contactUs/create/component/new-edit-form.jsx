import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Card from '@mui/material/Card';
import { Typography } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';

import { useRouter } from 'src/routes/hooks';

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
            <Typography>
              نام و نام خانوادگی : {currentItem?.name || ""}
            </Typography>
          </Grid>

          <Grid xs={12} md={12}>
            <Typography>
              ایمیل : {currentItem?.email || ""}
            </Typography>
          </Grid>

          <Grid xs={12} md={12}>
            <Typography>
              تلفن همراه : {currentItem?.phone || ""}
            </Typography>
          </Grid>


          <Grid xs={12} md={12}>
            <Typography>
              متن پیام : {currentItem?.message || ""}
            </Typography>
          </Grid>





          {/* 
          <Grid xs={12} md={12}>
            <Field.Upload name="videoFile" label="ویدیو" accept={'video/*'} />
          </Grid> */}

        </Grid>
      </Card>
    </Form >
  );
}
