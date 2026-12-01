import "./pages.css"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Button } from "../components/ui/button"
import { Textarea } from "@/components/ui/textarea"

function Contact() {
  return (
    <>
      <div className="Contact-Container">
        <div className="Page-Title">Contact</div>
        <div className="Card2">
          <Label>Name:</Label>
          <div className="chase-input">
            <Input />
          </div>
          <Label>Subject:</Label>
          <Input />
          <Label>Message:</Label>
          <Textarea />
          <Button className="Btn">Submit</Button>
        </div>
        <br></br>
        <div className="Sub-Contact">
          <div>Michael Gross</div>
          <div>Portland, Oregon</div>
          <div>Michaelgross.tn@gmail.com</div>
          <div>(541)-799-8375</div>
        </div>
      </div>
    </>
  )
}

export default Contact
