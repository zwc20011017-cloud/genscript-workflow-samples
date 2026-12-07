Attribute VB_Name = "EmployeeNoticeDemo"
Option Explicit

' Standalone fictional recreation. Requires desktop Excel and Word on Windows.
' Does not access company templates, systems, workbooks, or employee records.
Public Sub GenerateFictionalNotices()
    Dim wd As Object, doc As Object, r As Variant, records As Variant
    Dim folder As String, target As String, body As String, detail As String
    Dim kind As String, index As Long, madeFolder As Boolean
    records = Array( _
        Array("Jordan Lee", "SALARY", "February 1, 2027", "$62,000", "$67,000"), _
        Array("Alex Rivera", "ROLE", "February 8, 2027", "Operations Assistant", "Operations Coordinator"))
    If Len(ThisWorkbook.Path) = 0 Then
        MsgBox "Save this demo workbook to a local folder first.", vbExclamation
        Exit Sub
    End If
    If InStr(1, ThisWorkbook.Path, "://", vbTextCompare) > 0 Then
        MsgBox "Use a local folder, not a cloud document URL.", vbExclamation
        Exit Sub
    End If
    On Error GoTo Failed
    folder = ThisWorkbook.Path & Application.PathSeparator & "FictionalNotices_" & Format(Now, "yyyymmdd_hhnnss")
    MkDir folder
    madeFolder = True
    Set wd = CreateObject("Word.Application")
    wd.Visible = False
    For Each r In records
        index = index + 1
        If r(1) = "SALARY" Then
            kind = "Salary change notice"
            detail = "Your annual base salary will change from " & r(3) & " to " & r(4) & "."
        Else
            kind = "Role change notice"
            detail = "Your job title will change from " & r(3) & " to " & r(4) & "."
        End If
        body = kind & vbCrLf & vbCrLf & "Dear " & r(0) & "," & vbCrLf & vbCrLf & _
            "This notice confirms a change effective " & r(2) & "." & vbCrLf & _
            detail & vbCrLf & vbCrLf & "Fictional example for demonstration only."
        Set doc = wd.Documents.Add
        doc.Content.Text = body
        target = folder & Application.PathSeparator & "Fictional_Notice_" & Format(index, "00") & ".docx"
        doc.SaveAs2 target, 12 ' wdFormatXMLDocument
        doc.Close False
        Set doc = Nothing
    Next r
    wd.Quit
    Set wd = Nothing
    MsgBox index & " fictional notices saved to:" & vbCrLf & folder, vbInformation
    Exit Sub
Failed:
    Dim problem As String
    problem = Err.Description
    On Error Resume Next
    If Not doc Is Nothing Then doc.Close False
    If Not wd Is Nothing Then wd.Quit False
    If madeFolder Then
        MsgBox "The demo stopped: " & problem & vbCrLf & "Check for any partial output in " & folder, vbExclamation
    Else
        MsgBox "The demo stopped: " & problem, vbExclamation
    End If
End Sub
