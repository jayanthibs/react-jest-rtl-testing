import Counter from "./Counter";
import { fireEvent, render } from "@testing-library/react";

describe(Counter, () =>{

    it("count displays correct initial count", ()=>{
        const {getByTestId} = render(<Counter initialCount={0}/>);
        const countValue = Number(getByTestId("count").textContent);
        expect(countValue).toEqual(0);
    });

    it("count should increment by 1 if the increment button is clicked ", ()=>{
        const {getByTestId, getByRole} = render(<Counter initialCount={0}/>);
        const incrementBttn = getByRole("button", { name: "Increment" });
        const countValue1 = Number(getByTestId("count").textContent);
        expect(countValue1).toEqual(0);
        fireEvent.click(incrementBttn);
        const countValue2 = Number(getByTestId("count").textContent);
        expect(countValue2).toEqual(1);
    });

    it("count should decrement by 1 if the decrement button is clicked", ()=>{
        const {getByTestId, getByRole} = render(<Counter initialCount={0}/>);
        const decrementBttn = getByRole("button", { name: "Decrement" });
        const countValue1 = Number(getByTestId("count").textContent);
        expect(countValue1).toEqual(0);
        fireEvent.click(decrementBttn);
        const countValue2 = Number(getByTestId("count").textContent);
        expect(countValue2).toEqual(-1);
    });

    it("count resets to zero when reset button is clicked", ()=>{
         const {getByTestId, getByRole} = render(<Counter initialCount={50}/>);
        const resetBttn = getByRole("button", { name: "Reset" });
        const countValue1 = Number(getByTestId("count").textContent);
        expect(countValue1).toEqual(50);
        fireEvent.click(resetBttn);
        const countValue2 = Number(getByTestId("count").textContent);
        expect(countValue2).toEqual(0);
    });

    it("count should invert the signs if the reverse signs button is clicked", ()=>{
        const {getByTestId, getByRole} = render(<Counter initialCount={50}/>);
        const reverseBttn = getByRole("button", { name: "Reverse Sign" });
        const countValue1 = Number(getByTestId("count").textContent);
        expect(countValue1).toEqual(50);
        fireEvent.click(reverseBttn);
        const countValue2 = Number(getByTestId("count").textContent);
        expect(countValue2).toEqual(-50);

    });

});