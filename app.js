"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 변수의 데이터타입 명시
let stdId = 1111;
let stdName = 'lee';
let age = 20;
let gender = 'male';
let course = 'Typescript';
let completed = false;
// 컴파일 에러 : 컴파일 타임에 나타나는 에러
//              syntax 에러
// 열거형 : 사용자 정의 타입
var GenderType;
(function (GenderType) {
    GenderType["Male"] = "male";
    GenderType["Female"] = "female";
})(GenderType || (GenderType = {}));
// 인터페이스 클래스에 상속하기
class MyStudent {
    stdId = 91011;
    stdName = 'park';
    age = 30;
    gender = 'male';
    course = 'node.js';
    completed = true;
    // setName 오버라이딩
    setName(name) {
        this.stdName = name;
        console.log('이름 설정 : ' + this.stdName);
    }
}
const myInstance = new MyStudent();
myInstance.setName('앨리스');
// function getInfo(id : number) : Student
// {
//     return {
//         stdId : id,
//         stdName : 'lee',
//         // age : 20,
//         gender : GenderType.Female,
//         course : 'javascript',
//         completed : true
//     };
// }
// 객체생성 - new 가 생략
let std = {
    stdId: 91011,
    stdName: 'park',
    age: 30,
    gender: 'male',
    course: 'node.js',
    completed: true
};
function setInfo(student) {
    console.log(student);
}
// setInfo(std);
// console.log(getInfo(5678));
// 함수의 데이터타입 명시(매개변수, 리턴타입)
// 리턴 안하는 경우 void
// function Plus(a : number, b? : number) : void{
//     // return a + b;
// }
// // 객체 타입 지정
// const user : {name : string, age : number} = {
//     name : 'john',
//     age : 25
// }
// // any : 아무값이나 ok
// // 유니온(공용체)
// let anyVal : number | string = 100;
// anyVal = 'kim';
// // 타입 별칭
// type strOrNum = number | string;
// // 함수 유니온 타입 사용 예시
// let numStr : strOrNum = 100;
// let item : number;
// // string 변환 함수
// function convertToString(val : strOrNum) : string{
//     // 큰 범위에서 작은 범위로 가면 에러 발생
//     // item = numStr;
//     // typeof operator 사용 : 타입 가드
//     if(typeof val === 'string'){
//         item = 0;
//     }else{
//         item = val;
//     }
//     return String(val);
// }
// // number 변환 함수
// function convertToNumber(val : strOrNum) : number{
//     return Number(val);
// }
// console.log(convertToString(numStr));
// console.log(convertToNumber(numStr));
// // 배열
// let numbers : number[] = [1,2,3,4,5];
// let fruits : string[] = ['apple', 'banana', 'orange'];
// for(let i = 0; i < numbers.length; i++){
//     console.log(numbers[i]);
// }
// for(let i = 0; i < fruits.length; i++){
//     console.log(fruits[i]);
// }
// // 배열의 유니온 타입
// let mixedArray : (number | string)[] = [1, 'two', 3, 'four'];
// for(let i = 0; i < mixedArray.length; i++){
//     console.log(mixedArray[i]);
// }
// let infer = [1,2,3] // 타입 추론
// for(let i = 0; i < infer.length; i++){
//     console.log(infer[i]);
// }
// // 읽기전용
// let readOnlyArray : ReadonlyArray<number> = [1,2,3];
// // 튜플 : 타입의 순서가 정해져 있다.
// let greeting : [number, string, boolean] = [1, 'hello', true];
// for(let i = 0; i < greeting.length; i++){
//     console.log(greeting[i]);
// }
// spread 연산자
let firstArray = [1, 2, 3];
let secondArray = [4, 5, 6];
let mixed = [...firstArray, ...secondArray];
for (let i = 0; i < mixed.length; i++) {
    console.log(mixed[i]);
}
//# sourceMappingURL=app.js.map