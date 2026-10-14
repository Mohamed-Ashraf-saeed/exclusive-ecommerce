import iconPhone from "@assets/icons-phone.png";
import iconmail from "@assets/icons-mail.png";
import Breadcrumbs from "../components/BreadCramp";
import Button from "../components/atoms/Button";

export default function Contact() {
  return (
    <div className="contact-page main-page">
      <Breadcrumbs
        items={[{ label: "Home", link: "/" }, { label: "contact" }]}
      />
      <div className="page-content flex flex-col gap-x-15 lg:flex-row lg:items-center">
        <div className="contact-methods flex flex-col px-8.5 py-10 lg:w-85">
          <div className="call-method item-center border-textmuted flex flex-col justify-center border-b py-7.5">
            <h4 className="method-header mb-6 flex items-center gap-x-2">
              <img src={iconPhone} alt="iconPhone" />
              Call To Us
            </h4>
            <p className="method-descreption">
              We are available 24/7, 7 days a week.
              <br /> <br />
              Phone: +8801611112222
            </p>
          </div>
          <div className="write-method item-center flex flex-col justify-center py-7.5">
            <h4 className="method-header mb-6 flex items-center gap-x-2">
              <img src={iconmail} alt="iconmail" />
              Write To US
            </h4>
            <p className="method-descreption">
              Fill out our form and we will contact you within 24 hours.
              <br />
              <br />
              Emails: customer@exclusive.com <br /> <br />
              Emails: support@exclusive.com
            </p>
          </div>
        </div>

        <form className="massage-form mb-10 flex flex-col gap-y-8 md:px-9">
          <div className="user-data flex flex-col items-center gap-x-4 gap-y-4 md:flex-row">
            <label htmlFor="Name" className="relative w-full md:w-[33%]">
              <span className="absolute right-2.5 text-red-600">*</span>
              <input
                className="bg-muted w-full p-2"
                id="Name"
                type="text"
                placeholder="Your Name"
                required
              />
            </label>

            <label htmlFor="Email" className="relative w-full md:w-[33%]">
              <span className="absolute right-2.5 text-red-600">*</span>
              <input
                className="bg-muted w-full p-2"
                id="Email"
                type="email"
                placeholder="Your Email"
                required
              />
            </label>

            <label htmlFor="Phone" className="relative w-full md:w-[33%]">
              <span className="absolute right-2.5 text-red-600">*</span>
              <input
                className="bg-muted w-full p-2"
                id="Phone"
                type="tel"
                placeholder="Your Phone Number"
                required
              />
            </label>
          </div>

          <textarea
            className="bg-muted h-52"
            placeholder="Your Massage "
          ></textarea>
          <div className="footer flex justify-center md:justify-end">
            <Button name="Send Massage" btnWidth="215px" type="submit" />
          </div>
        </form>
      </div>
    </div>
  );
}
