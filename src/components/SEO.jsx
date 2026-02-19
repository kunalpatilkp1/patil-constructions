import { useEffect } from "react";

const SEO = ({ title, description }) => {
  useEffect(() => {
    if (title) document.title = title;

    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) {
      meta.setAttribute("content", description);
    }
  }, [title, description]);

  return null;
};

export default SEO;
