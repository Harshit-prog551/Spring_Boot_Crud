$(document).ready(function(){
    //show all users on UI
    function showAllUsers() {
        $.ajax({
            url: "/students",
            type: "GET",
            dataType: "json",
            success: function (students) {
                let rows = "";
                $.each(students, function (index, s) {
                    rows += "<tr>";
                    rows += "<td>" + s.studentName + "</td>";
                    rows += "<td>" + s.studentEmail + "</td>";
                    rows += "<td>" + s.studentAge + "</td>";
                    rows += "<td>" + s.studentGender + "</td>";
                    rows += "<td>";
                    rows += "<button type='button' class='edit' data-uid='" + s.studentId + "'>Edit</button> ";
                    rows += "<button type='button' class='delete' data-uid='" + s.studentId + "'>Delete</button>";
                    rows += "</td>";
                    rows += "</tr>";
                });

                $("#tbody").html(rows);
            }
        });
    }

    showAllUsers();


//insert

    $("#btnadd").click(function (e) {
        e.preventDefault();

        // let uid = $("#uid").val(); // empty = insert, filled = update
        let uname = $("#nameid").val();
        let uemail = $("#emailid").val();
        let uage = $("#ageid").val();
        let ugender = $("#genderid").val();

        // let actionType = (uid === "") ? "insert" : "update";

        let dataobj = {
            // studentId: uid,
            studentName: uname,
            studentEmail: uemail,
            studentAge: uage,
            studentGender: ugender,
        };

        $.ajax({
            url: "/students",
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify(dataobj),
            success: function (data) {
                $("#msg").html(data).show();
                $("#myform").trigger("reset");
                setTimeout(function () {
                    $("#msg").hide();
                }, 2000);
                //$("#uid").val(""); // reset ID
                showAllUsers();
            }
        });
    });



//delete
    $("tbody").on("click",".delete",function(e){
        e.preventDefault()
        let uid = $(this).attr("data-uid")
        $.ajax({
            url : "/students/"+uid,
            type : "DELETE",
            success : function(data){
                $("#msg").html(data).show();
                setTimeout(function () {
                    $("#msg").hide();
                }, 2000);
                showAllUsers()
            }
        })
    })


//edit
    $("tbody").on("click",".edit",function(e){
        e.preventDefault()
        let studentId = $(this).attr("data-uid")
        $.ajax({
            url : "/students/"+studentId,
            type : "PUT",
            dataType : "json",
            success : function(data){
                $("#uid").val(data.studentId);
                $("#nameid").val(data.studentName);
                $("#emailid").val(data.studentEmail);
                $("#ageid").val(data.studentAge);
                $("#genderid").val(data.studentGender);
            }
        })
    })

    $("#update").click(function (e) {
        e.preventDefault();

        let uid = $("#uid").val();
        let uname = $("#nameid").val();
        let uemail = $("#emailid").val();
        let uage = $("#ageid").val();
        let ugender = $("#genderid").val();

        // let actionType = (uid === "") ? "insert" : "update";

        let dataobj = {
            studentId: uid,
            studentName: uname,
            studentEmail: uemail,
            studentAge: uage,
            studentGender: ugender,
        };

        $.ajax({
            url: "/students",
            type: "PUT",
            contentType: "application/json",
            data: JSON.stringify(dataobj),
            success: function (data) {
                $("#msg").html(data).show();
                $("#myform").trigger("reset");
                setTimeout(function () {
                    $("#msg").hide();
                }, 2000);
                //$("#uid").val(""); // reset ID
                showAllUsers();
            }
        });
    });



})