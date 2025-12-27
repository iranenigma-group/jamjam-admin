import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { createSocial, updateSocial } from 'src/services/social';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import SelectFileComponent from 'src/components/selectFileModal';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    link: zod.string().min(1, { message: 'لینک شبکه اجتماعی اجباری است!' }),
    name: zod.string().min(1, { message: 'نام شبکه اجتماعی اجباری است!' }),
    // picture: zod.string().min(1, { message: 'عکس شبکه اجتماعی اجباری است!' }),


  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      link: currentItem?.link || '',
      name: currentItem?.name || '',
      picture: currentItem?.picture && ({ fileUrl: currentItem?.picture, fileAddressUrl: currentItem?.pictureUrl }) || '',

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
    setValue,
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
    try {

      console.log({ values })

      const sendData = {
        "link": values.link,
        "name": values.name,
        "picture": values?.picture?.fileUrl,
      }

      if (isEdit) {
        await updateSocial(currentItem?.id, sendData);

      } else {

        await createSocial(sendData);
      }

      reset();
      toast.success(isEdit ? 'شبکه اجتماعی با موفقیت ویرایش شد' : 'شبکه اجتماعی با موفقیت ساخته شد!');
      router.push(paths.dashboard.social.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>
          <Grid xs={12} md={12}>
            <SelectFileComponent
              // file={values.picture}
              // setFile={(files) => { console.log({ files }); setValue("picture", files); }}
              name="picture"
              width={150}
              boxHeight={150}
              label='انتخاب عکس'
            />

          </Grid>
          <Grid xs={12} md={6}>

            <Field.Text name="name" label="نام شبکه اجتماعی" />
          </Grid>
          <Grid xs={12} md={6}>

            <Field.Text name="link" label="لینک شبکه اجتماعی"
              inputProps={{
                style: {
                  direction: "ltr"
                }
              }}
            />
            {/* <Field.Text name="picture" label="عکس شبکه اجتماعی" /> */}

          </Grid>
        </Grid>
        <Stack alignItems="flex-end" sx={{ mt: 3 }}>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            ذخیره
          </LoadingButton>
        </Stack>
      </Card>
    </Form>
  );
}
