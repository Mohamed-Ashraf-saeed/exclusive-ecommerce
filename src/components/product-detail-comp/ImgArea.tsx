import { useState } from "react";
type ImgAreaProps = {
  images: string[];
  productName: string;
};
export default function ImgArea({ images, productName }: ImgAreaProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="img_area flex flex-wrap justify-center gap-y-10 lg:flex-nowrap mb-25">
      <div className="big-img bg-muted flex h-100 w-full items-center justify-center p-20 md:h-150 md:w-125 lg:order-2">
        <img
          className="object-fit h-78.5 w-111.5"
          src={selectedImage}
          alt={productName}
        />
      </div>

      <div className="multi-img-column flex flex-wrap justify-center gap-x-4 gap-y-4 lg:mr-8 lg:flex-col">
        {images.map((image, index) => (
          <button key={index} onClick={() => setSelectedImage(image)}>
            <img
              className="bg-muted p- h-34 w-30 md:w-42.5"
              src={image}
              alt={productName}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
