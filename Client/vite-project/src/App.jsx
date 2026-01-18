import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import AddUsersForm from './AddUsersForm.jsx';
import UsersTable from './UsersTable.jsx';
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<AddUsersForm />} />
        <Route path="/users" element={<UsersTable />} />
      </Routes>
    </>
  );
};

export default App;
