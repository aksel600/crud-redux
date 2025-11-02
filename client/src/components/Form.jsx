import { useEffect, useState } from "react";

const Form = () => {
  const [submitted, setSubmitted] = useState([]);

  const [exampleInput, setExampleInput] = useState({
    url: "",
    post_id: "",
    notes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExampleInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitted((prev) => [...prev, exampleInput]);
    console.log("All submitted so far:", [...submitted, exampleInput]);

    //

    try {
      const response = await fetch(
        `http://localhost:4001/crud/add/${exampleInput.url}/${exampleInput.post_id}/${exampleInput.notes}`
      );

      if (!response) {
        throw new Error(`HTTP ERROR! Status: ${response.status}`);
      }
    } catch (error) {
      console.log(error.message);
    }

    //

    setExampleInput({
      url: "",
      post_id: "",
      notes: "",
    });

    e.target.reset();
  };

  useEffect(() => {
    console.log(exampleInput);
  }, [exampleInput]);

  return (
    <form onSubmit={handleSubmit}>
      <div class="mb-3">
        <label for="exampleInputText" class="form-label">
          URL
        </label>
        <input
          type="text"
          class="form-control"
          id="exampleInputText"
          name="url"
          value={exampleInput.url}
          onChange={handleChange}
        />
      </div>
      <div class="mb-3">
        <label for="examplePostIDInput" class="form-label">
          PostID
        </label>
        <input
          type="number"
          class="form-control"
          id="examplePostIDInput"
          name="post_id"
          value={exampleInput.post_id}
          onChange={handleChange}
        />
      </div>
      <div class="mb-3">
        <label for="exampleNotesInput" class="form-label">
          Notes
        </label>
        <input
          type="text"
          class="form-control"
          id="exampleNotesInput"
          name="notes"
          value={exampleInput.notes}
          onChange={handleChange}
        />
      </div>
      <button type="submit" class="btn btn-primary">
        Submit
      </button>
    </form>
  );
};

export default Form;
