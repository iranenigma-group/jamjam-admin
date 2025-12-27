import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import { Box, Typography } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { sendDateToApi } from 'src/utils/format-time';

import { grey } from 'src/theme/core';
import { createVideo, updateVideo } from 'src/services/video';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import DatePickerComponent from 'src/components/datePicker';
import SelectFileComponent from 'src/components/selectFileModal';
import MediaTypeSelectBox from 'src/components/mediaType/selectBox';
import SingleQuizSelectBox from 'src/components/quizzes/singleQuiz/selectBox';
import SerialQuizSelectBox from 'src/components/quizzes/serialQuiz/selectBox';
import GenreSelectBox, { genreConvertDataToOption } from 'src/components/genre/selectBox';
import PersonSelectBox, { personConvertDataToOption } from 'src/components/person/selectBox';



export function NewEditForm({ currentItem, isEdit }) {
  const router = useRouter();

  // ----------------------------------------------------------------------

  const NewUserSchema = zod.object({

    title: zod.string().min(1, { message: 'عنوان اجباری است!' }),
    summary: zod.string().optional(),
    // poster: zod.string().min(1, { message: 'پوستر اجباری است!' }),
    // count: zod.number().min(0, { message: 'تعداد اجباری است!' }),
    // content: zod.object({
    //   label: zod.string().min(1, { message: 'محتوا اجباری است!' }),
    //   value: zod.string().min(1, { message: 'محتوا اجباری است!' }),
    // }),
    // season: zod.object({
    //   label: zod.string().min(1, { message: 'فصل اجباری است!' }),
    //   value: zod.string().min(1, { message: 'فصل اجباری است!' }),
    // }),

    // videoFile: schemaHelper.file({
    //   message: { required_error: 'فایل ویدیو اجباری است!' },
    // }),

    // isMovie: zod.boolean(),
  });

  // ----------------------------------------------------------------------

  const defaultValues = useMemo(
    () => ({
      title: currentItem?.title || '',
      summary: currentItem?.summary || '',
      isMovie: currentItem?.isMovie || false,

      language: currentItem?.language || '',
      imdbLink: currentItem?.imdbLink || '',
      imdbScore: currentItem?.imdbScore || '',
      yearOfProduction: currentItem?.date || '',
      audienceAge: currentItem?.audienceAge || "",
      score: currentItem?.score || 1,
      org: currentItem?.org || '',
      country: currentItem?.country || 'ایران',
      duration: currentItem?.duration || 0,
      broadcastDate: currentItem?.broadcastDate && `${currentItem?.broadcastDate}Z` || '',

      type: (currentItem?.type && ({ label: currentItem?.type?.title, value: currentItem?.type?.id })) || null,
      genre: (currentItem?.genre && (genreConvertDataToOption(currentItem?.genre))) || [],
      producer: (currentItem?.producer && (personConvertDataToOption(currentItem?.producer))) || [],
      director: (currentItem?.director && (personConvertDataToOption(currentItem?.director))) || [],
      writer: (currentItem?.writer && (personConvertDataToOption(currentItem?.writer))) || [],
      actors: (currentItem?.actors && (personConvertDataToOption(currentItem?.actors))) || [],
      host: (currentItem?.host && (personConvertDataToOption(currentItem?.host))) || [],

      poster: (currentItem?.poster && ({ fileAddressUrl: currentItem?.posterUrl, fileUrl: currentItem?.poster })) || null,
      trailer: (currentItem?.trailer && ({ fileAddressUrl: currentItem?.trailerUrl, fileUrl: currentItem?.trailer })) || null,

      singleQuiz: (currentItem?.singleQuiz && ({ label: currentItem?.singleQuiz?.title, value: currentItem?.singleQuiz?.id })) || null,
      serialQuiz: (currentItem?.serialQuiz && ({ label: currentItem?.serialQuiz?.title, value: currentItem?.serialQuiz?.id })) || null,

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

      const sendData = {
        "title": values.title,
        "isMovie": values.isMovie,
        "summary": values.summary,
        "language": values.language,
        "imdbLink": values.imdbLink,
        "imdbScore": values.imdbScore,
        "date": values.yearOfProduction,
        "audienceAge": values.audienceAge,
        "score": values.score,
        "org": values.org,
        "country": values.country,
        "duration": values.duration,
        "poster": values?.poster?.fileUrl,
        "posterMobile": "path/to/poster-mobile.jpg",
        "trailer": values?.trailer?.fileUrl,
        "actorIds": values.actors?.map(item => item?.value) || [],
        "categoryIds": values.genre?.map(item => item?.value) || [],
        "directorIds": values.director?.map(item => item?.value) || [],
        "hostIds": values.host?.map(item => item?.value) || [],
        "producerIds": values.producer?.map(item => item?.value) || [],
        "writerIds": values.writer?.map(item => item?.value) || [],

        "broadcastDate": sendDateToApi(values.broadcastDate),

        "typeId": values.type?.value,
        "serialQuizId": values.serialQuiz?.value,
        "singleQuizId": values.singleQuiz?.value
      }

      if (isEdit) {
        await updateVideo(currentItem?.id, sendData);

      } else {

        await createVideo(sendData);
      }

      reset();
      toast.success(isEdit ? 'محتوا با موفقیت ویرایش شد' : 'محتوا با موفقیت ساخته شد!');
      router.push(paths.dashboard.video.list);
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Card sx={{ p: 3 }}>
        <Grid container spacing={3}>

          {/* Basic Information */}

          <Grid xs={12} md={12}>
            <Box
              sx={{
                bgcolor: grey["900"],
                p: 2,
                borderRadius: 1
              }}
            >
              اطلاعات اولیه
            </Box>
          </Grid>

          {/* <Grid xs={12} md={12}>
            <Field.UploadAvatar name="poster" />
          </Grid> */}

          <Grid xs={12} md={12}>
            <Field.Text name="title" label="نام اثر" />
          </Grid>

          <Grid xs={12} md={12}>
            <Field.Text name="summary" label="خلاصه داستان" multiline rows={4} />
          </Grid>

          <Grid xs={12} md={4}>
            <Field.Switch
              name="isMovie"
              labelPlacement="start"
              label={
                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                  این محتوا یک فیلم است
                </Typography>
              }
              sx={{ mx: 0, width: 1, justifyContent: 'space-between' }}
            />
          </Grid>



          {/* Basic Information (END) */}

          {/* Additional Details */}

          <Grid xs={12} md={12}>
            <Box
              sx={{
                bgcolor: grey["900"],
                p: 2,
                borderRadius: 1
              }}
            >
              جزئیات بیشتر
            </Box>
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="language" label="زبان" />
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="imdbLink" label="پیوند آی ام دی بی"
              inputProps={{
                style: {
                  direction: "ltr"
                }
              }}
            />
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="imdbScore" label="امتیاز آی ام دی بی" />
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="yearOfProduction" label="سال تولید" type="number" />
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="audienceAge" label="حد پایین سن مخاطب" type="number" />
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="score" label="امتیاز" type="number" />
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="org" label="شبکه یا سازمان تولید کننده" />
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="country" label="کشور سازنده" />
          </Grid>

          <Grid xs={12} md={6}>
            <Field.Text name="duration" label="مدت" type="number" />
          </Grid>

          <Grid xs={12} md={6}>
            <DatePickerComponent
              value={new Date(values?.broadcastDate)}
              onChange={value => setValue("broadcastDate", value)}
              textFieldProps={{
                label: "زمان نمایش در سایت",
                sx: {
                  width: "100%"
                }
              }}

              withTime

            />          </Grid>

          {/* Additional Details (END) */}

          {/* Metadata */}

          <Grid xs={12} md={12}>
            <Box
              sx={{
                bgcolor: grey["900"],
                p: 2,
                borderRadius: 1
              }}
            >
              اطلاعات محتوا
            </Box>
          </Grid>

          <Grid xs={12} md={12}>
            <MediaTypeSelectBox name="type" label="نوع برنامه" />
          </Grid>

          <Grid xs={12} md={12}>
            <GenreSelectBox name="genre" label="ژانر" multiple />
          </Grid>

          <Grid xs={12} md={12}>
            <PersonSelectBox name="producer" label="تهیه کننده" multiple />
          </Grid>

          <Grid xs={12} md={12}>
            <PersonSelectBox name="director" label="کارگردان" multiple />
          </Grid>

          <Grid xs={12} md={12}>
            <PersonSelectBox name="writer" label="نویسنده" multiple />
          </Grid>

          <Grid xs={12} md={12}>
            <PersonSelectBox name="actors" label="بازیگران" multiple />
          </Grid>

          <Grid xs={12} md={12}>
            <PersonSelectBox name="host" label="مجری" multiple />
          </Grid>

          {/* Metadata (END) */}

          {/* Media */}

          <Grid xs={12} md={12}>
            <Box
              sx={{
                bgcolor: grey["900"],
                p: 2,
                borderRadius: 1
              }}
            >
              فایل ها
            </Box>
          </Grid>

          <Grid xs={12} md={12} container>
            <Grid xs={12} md={3} alignSelf="center">
              پوستر سایز پیشنهادی (<span dir='ltr'>1920 X 1080</span>)
            </Grid>
            <Grid xs={12} md={7}>

              <SelectFileComponent
                name="poster"
                width="100%"
                cardSx={{
                  aspectRatio: "1920 / 1080"
                }}
                boxHeight='100%'
                label='انتخاب عکس'
              />

            </Grid>

          </Grid>

          <Grid xs={12} md={12} container>
            <Grid xs={12} md={3} alignSelf="center">
              تیزر سایز پیشنهادی (<span dir='ltr'>1920 X 1080</span>)
            </Grid>
            <Grid xs={12} md={7}>

              <SelectFileComponent
                name="trailer"
                width="100%"
                cardSx={{
                  aspectRatio: "1920 / 1080"
                }}
                boxHeight='100%'
                label='تیزر'
              />
            </Grid>

          </Grid>


          {/* Media (END) */}

          {/* Quizzes */}

          <Grid xs={12} md={12}>
            <Box
              sx={{
                bgcolor: grey["900"],
                p: 2,
                borderRadius: 1
              }}
            >
              سوالات
            </Box>
          </Grid>

          <Grid xs={12} md={6}>
            <SingleQuizSelectBox name="singleQuiz" label="سوالات تکی" />
          </Grid>

          <Grid xs={12} md={6}>
            <SerialQuizSelectBox name="serialQuiz" label="سوالات سریالی" />
          </Grid>

          {/* Quizzes (END) */}


          {/* 
          <Grid xs={12} md={12}>
            <Field.Upload name="videoFile" label="ویدیو" accept={'video/*'} />
          </Grid> */}

        </Grid>
        <Stack alignItems="flex-end" sx={{ mt: 3 }}>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            ذخیره
          </LoadingButton>
        </Stack>
      </Card>
    </Form >
  );
}
