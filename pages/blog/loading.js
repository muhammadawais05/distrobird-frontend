import Image from "../../components/image";
import BlogLayout from "../../components/layout/blog";
import useAppName from "../../components/hooks/useAppName";
import ajaxLoaderImage from "../../public/images/ajax-loader.gif";

const Component = () => {
  const appName = useAppName();

  return (
    <BlogLayout title={`Sales Engagement Platform — ${appName}`}>
      <section className="home">
        <div className="top-scroll-bar" />
        <div id="wrapper">
          <main id="content">
            <div className="container">
              <section className="page-loader-wrapper d-flex flex-column justify-content-center align-items-center">
                <Image alt="loader" className="page-loader" src={ajaxLoaderImage} />
                <p className="entry-excerpt mt-2 text-center">Loading content...</p>
              </section>
            </div>
          </main>
        </div>
        {/* <!--#wrapper--> */}
      </section>
    </BlogLayout>
  );
};

export default Component;
