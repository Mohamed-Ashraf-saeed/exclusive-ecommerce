type BreakProps = {
  titles: string;
};

export default function Break({ titles }: BreakProps) {
  return (
    <div className="sec-break text-primary mb-5 flex items-center gap-x-4">
      <span className="bg-primary block h-10 w-5"></span>
      {titles}
    </div>
  );
}
