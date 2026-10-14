import Button from "../components/atoms/Button";
import Breadcrumbs from "../components/BreadCramp";

export default function NotFound() {
  return (
    <div className="not-found-page px-34">
      <Breadcrumbs
        items={[
          { label: "Home", link: "/" },
          { label: "Not found" }, // current page, no href
        ]}
      />
      <div className="flex flex-col items-center justify-center pt-20 pb-35">
        <h1 className="mb-10 text-[110px] font-medium">404 Not Found</h1>
        <p className="mb-20">
          Your visited page not found. You may go home page.
        </p>
        <Button
          name="Back to home page"
          to="/"
          btnWidth="254px"
          type="button"
        />
      </div>
    </div>
  );
}
