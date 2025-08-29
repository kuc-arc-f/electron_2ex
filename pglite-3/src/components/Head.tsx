//import { Routes, Route, Link } from 'react-router-dom';
import React from "react";
import {Link } from 'react-router-dom';
//
function Page() {
    return (
    <div>
        <Link to="/">Home</Link>
        <Link to="/about">&nbsp; [ about ]</Link>
        <Link to="/todo">&nbsp; [ todo ]</Link>
        <Link to="/plan">&nbsp; [ plan ]</Link>
        <hr />
    </div>
    );
}
export default Page;
