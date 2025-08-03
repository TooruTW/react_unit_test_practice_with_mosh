import { render, screen } from "@testing-library/react";
import UserAccount from "../../src/components/UserAccount";
import { User } from "../../src/entities";

const testAdminUser:User = {
   id: 1,
   name:"Tooru",
   isAdmin:true 
}
const testNotAdminUser:User = {
   id: 2,
   name:"Achaka",
   isAdmin:false 
}

describe("UserAccount", () => {
  it("should have username in any case", () => {
    render(<UserAccount user={testAdminUser}/>)
    const name = screen.getByText(testAdminUser.name)
    expect(name).toBeInTheDocument()
  });
  it("should have edit button when user is admin", () => {
    render(<UserAccount user={testAdminUser}/>)
    const button = screen.getByRole("button")
    expect(button).toBeInTheDocument()
    expect(button).toHaveTextContent("Edit")
  });

  it("should not have edit button when user is not admin", () => {
    render(<UserAccount user={testNotAdminUser}/>)
    const button = screen.queryByRole("button")
    expect(button).not.toBeInTheDocument()
  });
  
});
