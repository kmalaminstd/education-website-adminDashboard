import { useState, useEffect, useContext } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { CourseContext } from "../contexts/Course.context";
import toast from "react-hot-toast";

const EditCategory = () => {
  const { getSingleCategoryInfo, updateCategory } = useContext(CourseContext);
  const { id } = useParams();

  const [category, setCategory] = useState({
    name: "",
    active: "1", // default value (string for React select)
  });

  const [isChanged, setIsChanged] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const fetched = await getSingleCategoryInfo(id);

        setCategory({
          name: fetched?.name || "",
          active: String(fetched?.active ?? "1"), // convert to string for select
        });
      } catch (err) {
        console.log(err);
      }
    })();
  }, [id]);

  const handleChange = (e) => {
    setCategory((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setIsChanged(true); // mark that the user changed something
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try{
      const data = await updateCategory(id, category.name, category.active)
      if(data.status){
        toast.success(data.message)
      }else{
        toast.error(data.message)
      }
    }catch(err){
      console.log(err)
    }
    setIsChanged(false);
  };

  return (
    <div className="adminCategory_container p-3">
      <Card className="adminCategory_card">
        <Card.Body>
          <h3 className="mb-3">Edit Category</h3>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Category Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={category.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="active"
                value={category.active} // ✅ this ensures correct selection
                onChange={handleChange}
              >
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </Form.Select>
            </Form.Group>

            {/* ✅ Show button only when something changed */}
            {isChanged && (
              <Button type="submit" variant="success">
                Update Category
              </Button>
            )}
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default EditCategory;
