// // 일반적인 직원 정보
// let empName : string;
// let age : number;
// let empJob : string;
// function printEmp(empName : string, age : number, empJob : string) : void{
//     console.log(`${empName}의 나이는 ${age}이고, 직업은 ${empJob}입니다.`);
// }
// printEmp('kim', 20, 'developer');
// 멤버변수 == 속성 == 프로퍼티
// 멤버함수 == 메소드
var Employee = /** @class */ (function () {
    // private 변수는 기본적으로 _ 붙인다.
    // private _empName : string;
    // private _age : number;
    // private _empJob : string;
    // 생성자 만들기 : 초기화
    // 선택적 매개변수 : 지정 시 뒤에 나오는 매개변수도 옵션이어야 함
    function Employee(_empName, _age, _empJob) {
        var _this = this;
        this._empName = _empName;
        this._age = _age;
        this._empJob = _empJob;
        this.printEmp = function () {
            console.log("".concat(_this._empName, "\uC758 \uB098\uC774\uB294 ").concat(_this._age, "\uC774\uACE0, \uC9C1\uC5C5\uC740 ").concat(_this._empJob, "\uC785\uB2C8\uB2E4."));
        };
        // this._empName = empName;
        // this._age = age;
        // this._empJob = empJob;
    }
    Object.defineProperty(Employee.prototype, "empName", {
        // get/set
        get: function () {
            return this._empName;
        },
        set: function (val) {
            this._empName = val;
        },
        enumerable: false,
        configurable: true
    });
    return Employee;
}());
// 이 변수를 객체라고 함
var employee1 = new Employee('kim', 20, '소프트웨어개발자');
// 접근지정자 지정 시 외부 접근 불가
// set 지정 시 가능
employee1.empName = 'kong';
// employee1.age = 20;
// employee1.empJob = '개발자';
employee1.printEmp();
// 접근지정자 : public, private, protected
