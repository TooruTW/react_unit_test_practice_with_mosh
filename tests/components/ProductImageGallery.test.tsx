import { render, screen } from "@testing-library/react";
import ProductImageGallery from "../../src/components/ProductImageGallery";

describe("ProductImageGallery", () => {
  it("should be empty when array is empty", () => {
    const { container } = render(<ProductImageGallery imageUrls={[]} />);

    expect(container).toBeEmptyDOMElement();
  });
  it("should have right src in image tag", () => {
    const linksArr = ["asd", "qweqwe", "qweqwe"];
    render(<ProductImageGallery imageUrls={linksArr} />);

      const images = screen.getAllByRole("img");
      expect(images).toHaveLength(linksArr.length)
      linksArr.forEach((url,index)=>{
        expect(images[index]).toHaveAttribute('src',url)
      })


  });
});
