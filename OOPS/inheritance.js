class User{
    constructor(usn){
        this.usn = usn
    }
    logMe(){
        console.log('USERNAME is ${this.username}');
    }
}

class Teacher extends User{
    constructor(usn,email,password){
        super(usn)
        this.email=email
        this.password=password
    }

    addCourse(){
        console.log(`A new Course was added by ${this.usn}`);
    }
}

const chai = new Teacher("chai","chai@t.com","123")
chai.addCourse();