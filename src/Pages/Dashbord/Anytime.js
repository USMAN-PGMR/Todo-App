import React, { useContext, useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, setDoc, where } from "firebase/firestore";
import { AuthContext } from "../../Context/AuthContext";
import { firestore } from "../../Config/firebase";
import { Table, Thead, Tbody, Tr, Th, Td } from "react-super-responsive-table";
import swal from "sweetalert";
import dayjs from "dayjs";
import Calendar from "react-calendar";

// const initialState = {
//   title: "",
//   location: "",
//   discription: "",
// };

export default function Anytime() {

  const [documents, setDocuments] = useState([]);
  const [todo, setTodo] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleteProcessing, setIsDeleteProcessing] = useState(null);
  const [isUpdateProcessing, setIsUpdateProcessing] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const { user } = useContext(AuthContext);

  // -----------GET THE DATA FROM FIREBASE----------------
  const fetchDocuments = async () => {
    setIsLoading(true);
    try {
      const q = query(
        collection(firestore, "Todos"),
        orderBy("dateCreated", "asc"),
        where("createdBy.uid", "==", user.uid),
        where("status", "==", "active")
      );
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map((doc) => doc.data());
      setDocuments(data);
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchDocuments();
  }, [user]);
// -------------HANDLE CHANGE----------------
  const handleChange = (e) => {
    setTodo((prevState) => ({ ...prevState, [e.target.name]: e.target.value }));
  };
// -----------------HANDLE UPDATED----------------
  const handleUpdate = async () => {
    setIsUpdateProcessing(todo.id);
    try {
      const formData = {
        ...todo,
        dateModified: serverTimestamp(),
        emailModified: {
          email: user.email,
          uid: user.uid,
        },
      };
      await setDoc(doc(firestore, "Todos", formData.id), formData, { merge: true });
      // ---SET ACCORDING TO CALENDER SELECTION---
      setDocuments((prevState) => {
        const updatedDocuments = prevState.map((doc) => {
          if (doc.id === formData.id) {
            return formData;
          }
          return doc;
        });
        return updatedDocuments;
      });
      window.toastify("Todo has been updated successfully", "success");
    } catch (error) {
      console.error(error);
      window.toastify("Something went wrong! Todo isn't added", "error");
    }
    setIsUpdateProcessing(null);
  };
// -----------------HANDLE DELETED------------------
  const handleDelete = async (todo) => {
    swal({
      title: "Are you sure?",
      text: "Do you want to delete this todo?",
      icon: "warning",
      buttons: ["Cancel", "Delete"],
      dangerMode: true,
    }).then(async (willDelete) => {
      if (willDelete) {
        setIsDeleteProcessing(todo.id);
        try {
          const formData = { ...todo };
          formData.dateDeleted = serverTimestamp();
          formData.status = "inactive";
          await setDoc(doc(firestore, "Todos", formData.id), formData, { merge: true });
          setDocuments((prevState) => prevState.filter((doc) => doc.id !== todo.id));
          window.toastify("Todo has been deleted successfully", "success");
        } catch (error) {
          console.error(error);
          window.toastify("Something went wrong", "error");
        }
        setIsDeleteProcessing(null);
      }
    });
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const filteredDocuments = selectedDate
    ? documents.filter((todo) => dayjs(todo.time).isSame(selectedDate, "day"))
    : documents;


  return (
    <>
      <div className="container addTodo">
        <div className="row">
          <div className="col">
            <h3>Any Time</h3>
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
                My Todos
              </h1>
            </div>
            <div className="card border border-0 px-3 py-4 mt-3">
              {!isLoading ? (
                documents.length > 0 ? (
                  <div className="container-fluid">
                    <div className="col">
                      <div className="row justify-content-end">
                        <button className="btn btn-sm w-auto" data-bs-toggle="modal" data-bs-target="#editModel1"><i class="fa-regular fa-calendar-check " style={{ fontSize: "24px" }}></i></button>
                      </div>
                    </div>
                    <div className="col mt-2">
                      <div className="row">


                        <Table className="custom-table " >
                          <Thead>
                            <Tr >
                              <Th >S.No.</Th>
                              <Th >Time</Th>
                              <Th>Title</Th>
                              <Th>Location</Th>
                              <Th>Discription</Th>
                              {/* <Th>Email</Th> */}
                              <Th>Action</Th>
                            </Tr>
                          </Thead>
                          <Tbody>
                            {filteredDocuments.length> 0 
                            ? (filteredDocuments.map((todo, i) => {
                              return (
                                <Tr key={i}>
                                  <Td>{i + 1}</Td>
                                  <Td>{dayjs(todo.time).format("DD-MM-YYYY")}</Td>
                                  <Td>{todo.title}</Td>
                                  <Td>{todo.location}</Td>
                                  <Td>{todo.discription}</Td>
                                  {/* <Td>{todo.createdBy.email}</Td> */}
                                  <Td >
                                    <button className="btn btn-sm btn-info me-1  mt-md-0 text-white" data-bs-toggle="modal" data-bs-target="#editModel" onClick={() => setTodo(todo)} >
                                      {/* {(!isUpdateprocessing && todo.id === todo.id)
                                ? <i class="fa-regular fa-pen-to-square"></i>
                                : <div className="spinner-border spinner-border-sm"></div>
                              } */}
                                      {!isUpdateProcessing || isUpdateProcessing !== todo.id
                                        ? (
                                          <i class="fa-regular fa-pen-to-square"></i>
                                        )
                                        : (
                                          <div className="spinner-border spinner-border-sm"></div>
                                        )}
                                    </button>
                                    <button className="btn btn-sm btn-danger  mt-md-0 text-white  " disabled={isDeleteProcessing} onClick={() => { handleDelete(todo) }}>
                                      {/* {console.log('isDeleteprocessing', isDeleteprocessing)} */}
                                      {!isDeleteProcessing || isDeleteProcessing !== todo.id ? (
                                        <i class="fa-solid fa-trash"></i>
                                      ) : (
                                        <div className="spinner-border spinner-border-sm"></div>
                                      )}
                                    </button>
                                  </Td>
                                </Tr>
                              );
                            }))
                            :  (
                              <tr>
                                <td colSpan="6" className="text-center">
                                No todos found for the selected date.
                                </td>
                              </tr>
                            )}
                          </Tbody>
                        </Table>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center h5 py-2"><span className="text-danger"> &#128546; HURRAY!</span> No Task available,Click on the Add Todo button to add your task</div>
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
      <div className="modal fade" id="editModel" >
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
                  <input type="text" name="location" className='form-control' placeholder='Enter Location' value={todo.location} onChange={handleChange} />
                </div>
                <div className="col-12  mb-3">
                  <input type="date" name="time" className='form-control' placeholder='Set Time' value={todo.time} onChange={handleChange} />
                </div>
                <div className="col-12  mb-3">
                  <textarea type="text" name="discription" className='form-control' rows='3' placeholder='Enter the discription' value={todo.discription} onChange={handleChange} />
                </div>

              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              <button type="button" className="btn btn-info text-white" data-bs-dismiss="modal" onClick={handleUpdate}>Save changes</button>
            </div>
          </div>
        </div>
      </div>
      {/* ----------modal for calander */}
      <div className="modal fade" id="editModel1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <Calendar
              className="w-100"
              onChange={handleDateChange}
              value={selectedDate}
            />
          </div>
        </div>
      </div>

    </>
  );
}
