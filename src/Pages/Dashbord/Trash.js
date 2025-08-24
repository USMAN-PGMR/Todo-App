import React, { useContext, useEffect, useState } from "react";
import { collection,  getDocs, orderBy, query,  where } from "firebase/firestore";
import { AuthContext } from "../../Context/AuthContext";
import { firestore } from "../../Config/firebase";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
// import swal from "sweetalert";
import dayjs from "dayjs";

// const initialState = {
//   title: "",
//   location: "",
//   discription: "",
// };

export default function Trash() {

  const [documents, setDocuments] = useState([]);
  // const [todo, setTodo] = useState({});   //FOR get,dlt,update todo
  const [isLoading, setIsloading] = useState(true);
  // const [isDeleteprocessing, setIsDeleteprocessing] = useState(false);
  // const [isUpdateprocessing, setIsUpdateprocessing] = useState(false);
  // ------

  const { user } = useContext(AuthContext);
  //-------------- fetch documents, read/get all documents in a collection
  const fetchDocuments = async () => {
    setIsloading(true);
    let array = [];
    //firebase
    // const querySnapshot = await getDocs(collection(firestore, "Todos"));   //OR   isi user k todos
    const q = query(collection(firestore, "Todos"),orderBy("dateDeleted", "asc"), where("createdBy.uid", "==", user.uid ),where("status","==","inactive"));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      let data = doc.data();
      // doc.data() is never undefined for query doc snapshots
      // console.log(data);
      array.push(data);
      // console.log(array)
    });
    setDocuments(array);
    setIsloading(false);
  };

  useEffect(() => {
    fetchDocuments();
  }, [user]);

//--------Handle Change-----------
// const handleChange=e=>{
//   setTodo(s=>({...s,[e.target.name]:e.target.value}))
// }
  // ---------update todo----------
  // const handleUpdate=async()=>{
  //   // console.log(todo)
  //   const formData={...todo}
  //   formData.dateCreated=formData.dateCreated
  //   formData.dateModified=serverTimestamp()
    
  //   // fihal yaha to jo ak hi user ho ga lkn agr zayada users hon to tab b ham pta lga sakty hain k lastTime kis ny update keya
  //   formData.emailModified={
  //     email:user.email,
  //     uid:user.uid
  //   }
  //   setIsUpdateprocessing(true)
  //   try{
  //     await setDoc(doc(firestore, "Todos", formData.id), formData,{merge:true});
  //     window.toastify("Todo has been updated successfully","success")
  //     let newDocuments=documents.map((doc)=>{
  //       if(doc.id == todo.id)
  //       return todo
  //       return doc
  //     })
  //     setDocuments(newDocuments)
  //   }catch(err){
  //     console.error(err)
  //     window.toastify("Something went wrong! Todo isn't added","error")
  //   }
  //   setIsUpdateprocessing(false)
  //   console.log(formData)
  // }


// --------delete todos----------------
  // const handleDelete=async(todo)=>{
  //   swal({
  //     title: "Are you sure?",
  //     text: "Do you want to delete this todo?",
  //     icon: "warning",
  //     buttons: ["cancel", "Delete"],
  //     // buttons: true,
  //     dangerMode: true,
  //   })
  //   .then(async(willDelete) => {
  //     if (willDelete) {
        
  //       console.log(todo)
  //       setIsDeleteprocessing(true)
  //       try{
  //         // firebase
  //         // await deleteDoc(doc(firestore, "Todos", todo.id));
  //         todo.status="inactive"
    
  //         let newDocuments=documents.filter((doc)=>{
  //           return doc.id !== todo.id
  //         })
  //         setDocuments(newDocuments)
  //         window.toastify("Todo has been deleted succesfully","success")
  //       }catch(err){
    
  //         console.error(err)
  //         window.toastify('Something went wronge',"error")
  //       }
  //       setIsDeleteprocessing(false)
      
  //   } 
  // })
    
  // }
  return (
    <>
      <div className="container addTodo">
      <div className="row">
        <div className="col">
          <h3>Trash</h3>
        </div>
      </div>
      <hr className='mb-4' />
        <div className="row py-sm-auto py-md-5 px-sm-0">
          <div className="col">
            <div className="row">
              <h1
                className="text-center"
                style={{ textShadow: "1px 2px 2px black" }}
              >
                Deleted Todos
              </h1>
            </div>
            <div className="card border border-0 px-3 py-4 mt-3">
              {!isLoading ? (
                documents.length > 0 ? (
                  <Table className="custom-table" >
                  <Thead>
                    <Tr >
                      <Th >S.No.</Th>
                      <Th >Time</Th>
                      <Th>Title</Th>
                      <Th>Location</Th>
                      <Th>Discription</Th>
                      {/* <Th>Email</Th> */}
                      {/* <Th>Action</Th> */}
                    </Tr>
                  </Thead>
                  <Tbody>
                    {documents.map((todo, i) => {
                      return (
                        <Tr key={i}>
                          <Td>{i + 1}</Td>
                          <Td>{dayjs(todo.time).format("DD-MM-YYYY")}</Td>
                          <Td>{todo.title}</Td>
                          <Td>{todo.location}</Td>
                          <Td>{todo.discription}</Td>
                          {/* <Td>{todo.createdBy.email}</Td> */}
                          
                        </Tr>
                      );
                    })}
                  </Tbody>
                </Table>
                ) : (
                  <div className="text-center h5 py-2">Your <i class="fa-solid fa-trash" style={{ color: 'red' }}></i> is Empty</div>
                )
              ) : (
                <div className="text-center">
                  <div className="spinner spinner-grow"></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* --------MODAL------------ */}
{/* <div className="modal fade" id="editModel" >
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" >Update Todo</h1>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div className="modal-body">
      <div className="row p-2">
                <div className="col-12 col-md-6 mb-3">
                  <input type="text" name="title" className='form-control' placeholder='Enter Title' value={todo.title} onChange={handleChange} />
                </div>
                <div className="col-12 col-md-6 mb-3">
                  <input type="text" name="location" className='form-control' placeholder='Enter Location'value={todo.location} onChange={handleChange} />
                </div>
                <div className="col-12  mb-3">
                  <input type="datetime-local" name="time" className='form-control' placeholder='Set Time'value={todo.time} onChange={handleChange} />
                </div>
                <div className="col-12  mb-3">
                  <textarea type="text" name="discription" className='form-control' rows='3' placeholder='Enter the discription'value={todo.discription} onChange={handleChange} />
                </div>
              
              </div>
      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancle</button>
        <button type="button" className="btn btn-info text-white"data-bs-dismiss="modal"  onClick={handleUpdate}>Save changes</button>
      </div>
    </div>
  </div>
</div> */}
    </>
  );
}
