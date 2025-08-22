import React, { Component } from "react";

class MyClass extends Component{
    constructor(){
        super()
        // this.name='Ritesh';
        // this.city='Mumbai';

        this.state={name:'Ritesh',city:'Mumbai'}
    }

    change=()=>{
        this.setState({name:'Kunal'})
    }

    render(){
        return(
            <>
                <h1>Good Morning..!!</h1>
                <p>Student name is {this.state.name}</p>
                <p>Student  is from {this.state.city}</p>
                <button onClick={this.change}>Change</button>
            </>
        )
    }
}

export default MyClass;