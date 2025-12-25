import { useContext, useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { CourseContext } from "../contexts/Course.context";
import toast from "react-hot-toast";


const AddCategory = () => {

  const { createCategory } = useContext(CourseContext)

  const [category, setCategory] = useState({ name: "", status: "1" });

  const handleChange = (e) => {
    setCategory({ ...category, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try{

      const data = await createCategory(category.name, category.status)

      if(data?.status){
        toast.success(data?.result?.message)
        setCategory({name: "", status: "1"})
      }else{
        toast.error("Failed to add category")
      }

      console.log(data);
      

    }catch(err){
      toast.error("Failed to add category")
    }
   
  };

  return (
    <div className="adminCategory_container p-3">
      <Card className="adminCategory_card">
        <Card.Body>
          <h3 className="mb-3">Add Category</h3>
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
                name="status"
                value={category.status}
                onChange={handleChange}
              >
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </Form.Select>
            </Form.Group>

            <Button type="submit" variant="success">
              Add Category
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AddCategory;
