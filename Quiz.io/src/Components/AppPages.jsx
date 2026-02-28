import { NavLink, useLocation } from "react-router-dom";

const AppPages = () => {
  const location = useLocation();

  const pageArr = [
    {
      page: "Home",
      route: "/home",
    },
    {
      page: "About",
      route: "/about",
    },
    {
      page: "Features",
      route: "/features",
    },
    {
      page: "Working",
      route: "/working",
    },
    {
      page: "FAQs",
      route: "/faqs",
    },
    {
      page: "Contact",
      route: "/contact",
    },
  ];
  return (
    <ul className="flex gap-5 font-semibold text-xl text-gray-500">
      {pageArr.map((elem, idx) => {
        let active = false;
        if (elem.route === "/") {
          active =
            location.pathname === "/" ||
            location.pathname.startsWith("/generate-quiz") ||
            location.pathname.startsWith("/quiz");
        } else {
          active = location.pathname.startsWith(elem.route);
        }

        return (
          <NavLink
            key={idx}
            to={elem.route}
            className={active ? "text-blue-600 font-bold" : "text-gray-500"}
          >
            {elem.page}
          </NavLink>
        );
      })}
    </ul>
  );
};

export default AppPages;
