import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ListView } from './component/listView';


// ----------------------------------------------------------------------

const metadata = {
  title: `لیست تبلیغات وسط ویدیو ها  - ${CONFIG.site.name}`,
  miniTitle: "تبلیغات وسط ویدیو"
};

export default function ListPage() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ListView
        listTitle={metadata?.miniTitle || ""}
      />
    </>
  );
}


