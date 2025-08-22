import React from "react";
import { Link, NavLink } from "react-router-dom";

const Menu=()=>{
    return(
        <>
            {/* <Link to='/about'>ABOUT</Link> &nbsp; */}
            <Link to='/contact'>Contact</Link> <br></br>



            <NavLink to='/about' className={({isActive})=>
                (isActive ? 'active_class':'inactive_class')
            }>About</NavLink>
        </>
    )
}

export default Menu;