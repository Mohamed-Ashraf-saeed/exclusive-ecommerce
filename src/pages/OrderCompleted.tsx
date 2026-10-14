import Button from "../components/atoms/Button";
import Breadcrumbs from "../components/BreadCramp";
import { type Order } from "./CheckOut";

export default function OrderCompleted() {
  const orderString = localStorage.getItem("lastOrder");

  if (!orderString) {
    return <div>no last order</div>;
  }

  const order: Order = JSON.parse(orderString);

  return (
    <div className="order-completed-page px-34">
      <Breadcrumbs
        items={[
          { label: "Home", link: "/" },
          { label: "order completed" }, // current page, no href
        ]}
      />
      <div
        className="flex flex-col items-center justify-center gap-y-10 pt-20 pb-35 text-lg"
        data-testid="order-success"
      >
        <h1 className="text-primary mb-10 text-[30px] font-medium">
          <span className="bg-primary mr-4 rounded-full p-1">✔️</span>
          Your order is completed
        </h1>
        <p className="">
          Your order seriel Number is
          <span className="p-4 text-green-400">{order.id}</span>
        </p>
        <p>
          The total is : {order.total} $ ordered at
          <span className="p-4 text-green-400">
            {order.createdAt.split("T")[0]}
          </span>
          the
        </p>
        <p> payment method is {order.paymentMethod}</p>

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
