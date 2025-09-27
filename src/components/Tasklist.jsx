import React, { useState } from "react";
import { IoMdAddCircleOutline } from "react-icons/io";
import { MdFilterList } from "react-icons/md";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const TaskList = () => {
  const [showFilters, setShowFilters] = useState(false);

  // Sample tasks data
  const tasks = [
    {
      id: "task1",
      assigned: "Project From Prefilled",
      button: "Unnati",
      title: "#T01198",
      status: "backlog",
    },
    {
      id: "task2",
      assigned: "Device Catalogue From Prefilled",
      title: "#T01199",
      button: "dMRV RenewCred",
      status: "backlog",
    },
    {
      id: "task3",
      assigned: "Device Types From Prefilled",
      title: "#T01201",
      button: "dmrv Renewcard",
      status: "inProgress",
    },
    {
      id: "task4",
      assigned: "Device Information Update",
      title: "#T01203",
      button: "Unnati",
      status: "inProgress",
    },
    {
      id: "task5",
      assigned: "Invoice Fetch Issue",
      title: "#T01204",
      button: "dMRV RenewCred",
      status: "done",
    },
    {
      id: "task6",
      assigned: "Users Data PreFill",
      title: "#T01205",
      button: "Unnati",
      status: "done",
    },
    {
      id: "task7",
      assigned: "Product Module Release",
      title: "#T01206",
      button: "Unnati",
      status: "completed",
    },
    {
      id: "task8",
      assigned: "Project Module Change",
      title: "#T01207",
      button: "Unnati",
      status: "completed",
    },
  ];

  const columns = [
    {
      id: "backlog",
      title: "Backlog",
      topborderColor: "border-t-red-500",
      tasks: tasks.filter((task) => task.status === "backlog"),
      color: "bg-red-100",
      borderColor: "border-l-red-500",
    },
    {
      id: "inProgress",
      title: "In Progress",
      topborderColor: "border-t-orange-500",
      tasks: tasks.filter((task) => task.status === "inProgress"),
      color: "bg-orange-100",
      borderColor: "border-l-orange-500",
    },
    {
      id: "done",
      title: "Done",
      topborderColor: "border-t-gray-500",
      tasks: tasks.filter((task) => task.status === "done"),
      color: "bg-gray-100",
      borderColor: "border-l-gray-500",
    },
    {
      id: "completed",
      title: "Completed",
      topborderColor: "border-t-green-500",
      tasks: tasks.filter((task) => task.status === "completed"),
      color: "bg-green-100",
      borderColor: "border-l-green-500",
    },
  ];

  // Handle Drag and Drop
  const onDragEnd = (result) => {
    const { destination, source } = result;
    if (!destination) return;

    const sourceColumn = columns.find((col) => col.id === source.droppableId);
    const destinationColumn = columns.find(
      (col) => col.id === destination.droppableId
    );

    const [removed] = sourceColumn.tasks.splice(source.index, 1);
    destinationColumn.tasks.splice(destination.index, 0, removed);

    setColumns([...columns]);
  };

  return (
    <div className="container mx-auto bg-white rounded-3xl w-svw shadow-2xl  min-h overflow-auto mt-6">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Tasks List</h2>
        <div className="flex space-x-4">
          {/* Add Task Button */}
          <button className="flex items-center gap-1 px-4 py-2 border-2 border-sky-500 text-sky-700 rounded-lg hover:bg-sky-100 text-sm sm:text-base">
            <span className="text-2xl">
              <IoMdAddCircleOutline />
            </span>
            Task
          </button>

          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-1 px-4 py-2 border-2 border-sky-500 text-sky-700 rounded-lg hover:bg-sky-100 text-sm sm:text-base"
          >
            <span className="text-2xl">
              <MdFilterList />
            </span>
            Filters
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="bg-gray-100 p-4 rounded-2xl shadow-md mb-6">
          <h3 className="text-lg font-semibold">Filters</h3>
        </div>
      )}

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex justify-center space-x-4   bg-white py-8 rounded-2xl overflow-x-auto">
          {columns.map((column, index) => (
            <Droppable key={index} droppableId={column.id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`bg-gray-200 rounded-lg shadow-md w-72 min-w-[250px] flex-shrink-0`}
                >
                  <div
                    className={`flex justify-between items-center p-2 bg-white  border-t-8 ${column.topborderColor} mb-4 rounded-t-lg`}
                  >
                    <h3 className={`text-lg font-semibold text-center`}>
                      {column.title}
                    </h3>
                    <span className="text-lg bg-gray-200  flex justify-center w-6 rounded-xl text-gray-900">
                      {column.tasks.length}
                    </span>
                  </div>                  
                  <div className="space-y-2">
                    {column.tasks.map((task, index) => (
                      <Draggable
                        key={task.id}
                        draggableId={task.id}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`task-card bg-white border-l-4 p-1 m-1 ${column.borderColor} rounded-md shadow-sm cursor-pointer hover:bg-gray-200`}
                            style={{
                              ...provided.draggableProps.style,
                              maxHeight: "120px",
                              maxWidth: "400px",
                            }}
                          >
                            <div className="flex justify-self-center">
                              <button className="ml-32  bg-sky-100 p-1  text-blue-600 font-semibold rounded-lg">
                                {task.button}
                              </button>
                            </div>
                            <h4 className="text-lg text-gray-500 mb-3">
                              {task.title}
                            </h4>
                            <p className="text-xs text-gray-600">
                              {task.assigned}
                            </p>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  </div>
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default TaskList;
