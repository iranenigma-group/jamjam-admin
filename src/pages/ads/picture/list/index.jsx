import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ListView } from './component/listView';


// ----------------------------------------------------------------------

const metadata = {
  title: `لیست تصویر تبلیغات ها  - ${CONFIG.site.name}`,
  miniTitle: "تصویر تبلیغات"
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


