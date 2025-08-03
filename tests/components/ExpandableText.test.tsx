import { render, screen } from "@testing-library/react";
import ExpandableText from "../../src/components/ExpandableText";
import userEvent from "@testing-library/user-event";

describe("ExpandableTest", () => {
  const testingText =
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellat maxime reiciendis voluptates saepe tenetur repudiandae molestias. Obcaecati exercitationem necessitatibus sequi sed sit dolorum ipsam vitae reiciendis natus eaque unde voluptatem quibusdam vero, ut quo nihil animi doloremque, fugiat tempore architecto repellendus excepturi. Error eius deleniti quidem aspernatur quos esse, excepturi, nesciunt mollitia nulla odit modi quia. Unde laudantium doloremque, vitae ducimus placeat provident neque officiis, ut illo, magni qui quae sunt! Aut assumenda dignissimos ad cumque magni quam praesentium? Similique esse inventore modi libero ipsam numquam maiores laborum veniam, quas reiciendis. Cupiditate dolor voluptatum iure sed fuga quaerat inventore quia.";

  it("should have button & limited char count", () => {
    render(<ExpandableText text={testingText} />);

    const aritcle = screen.getByRole("article");
    expect(aritcle).toBeInTheDocument();
    expect(aritcle.textContent).toHaveLength(255 + 3);

    const truncatedText = testingText.substring(0, 255) + "...";
    expect(screen.getByText(truncatedText)).toBeInTheDocument();

    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Show More");
  });

  it("should button change to Show Less & expend the text content", async () => {
    render(<ExpandableText text={testingText} />);

    const button = screen.getByRole("button");
    const aritcle = screen.getByRole("article");
    const user = userEvent.setup();

    await user.click(button);

    expect(aritcle.textContent).toHaveLength(testingText.length);
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Show Less");
  });

  it("should button change to Show more & truncated the text content", async () => {
    render(<ExpandableText text={testingText} />);

    const button = screen.getByRole("button");
    const aritcle = screen.getByRole("article");
    const user = userEvent.setup();

    await user.click(button);
    await user.click(button);

    expect(aritcle.textContent).toHaveLength(255+3);

    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Show More");
  });
});
