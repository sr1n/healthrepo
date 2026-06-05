import React from 'react';

class UserList extends React.Component{

    constructor(props)
    {
        super(props);

        this.state={
            users:[{name:'XYZ'},
                   {name:'kiran'},
                   {name:'Abhi'}
            ]
        }

    }

    render()
    {
      return(
        
        <div>
            <ul>
            {this.state.users.map(users=>(
            <li>{users.name}</li>
            ))}
            </ul>
        </div>
      )
    }
}

export default UserList;