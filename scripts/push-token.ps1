$src = Get-ChildItem "$env:TEMP\cout2-*.txt" | Sort-Object LastWriteTime -Descending | Select-Object -First 1 -ExpandProperty FullName
$lines = Get-Content $src
$user = ($lines | Where-Object { $_ -like 'username=*' }) -replace 'username=',''
$token = ($lines | Where-Object { $_ -like 'password=*' }) -replace 'password=',''
$b64 = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("$($user):$($token)"))
$env:GIT_TERMINAL_PROMPT = '0'
$env:GCM_INTERACTIVE = 'Never'
$oF = "$env:TEMP\push-hdr-out.txt"; $eF = "$env:TEMP\push-hdr-err.txt"
$p = Start-Process -FilePath git -ArgumentList '-c',"`"http.extraheader=AUTHORIZATION: basic $b64`"",'-c','credential.helper=','push' -RedirectStandardOutput $oF -RedirectStandardError $eF -NoNewWindow -Wait -PassThru
"PUSH_EXIT=$($p.ExitCode)"
Get-Content $oF -ErrorAction SilentlyContinue | Select-Object -Last 4
Get-Content $eF -ErrorAction SilentlyContinue | Select-Object -Last 4
