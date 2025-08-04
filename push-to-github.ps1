# PowerShell script to push to GitHub
# 使用说明：根据您的实际情况选择执行相应的命令

Write-Host "=== GitHub推送助手 ===" -ForegroundColor Green
Write-Host ""

# 检查是否已配置remote
$remotes = git remote -v
if ($remotes) {
    Write-Host "当前已配置的remote:" -ForegroundColor Yellow
    git remote -v
    Write-Host ""
    
    # 询问是否要推送
    $push = Read-Host "检测到已配置remote，是否立即推送？(y/n)"
    if ($push -eq 'y') {
        git push -u origin master
    }
} else {
    Write-Host "未检测到remote配置" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "请选择操作：" -ForegroundColor Cyan
    Write-Host "1. 添加已存在的GitHub仓库"
    Write-Host "2. 使用gh CLI创建新仓库（需要安装gh）"
    Write-Host "3. 退出"
    
    $choice = Read-Host "请输入选项 (1-3)"
    
    switch ($choice) {
        "1" {
            $repoUrl = Read-Host "请输入GitHub仓库URL (例如: https://github.com/username/repo.git)"
            git remote add origin $repoUrl
            
            $push = Read-Host "是否立即推送？(y/n)"
            if ($push -eq 'y') {
                git push -u origin master
            }
        }
        "2" {
            $repoName = Read-Host "请输入新仓库名称"
            $visibility = Read-Host "仓库类型 (public/private)"
            
            # 尝试使用gh CLI
            try {
                gh repo create $repoName --$visibility --source=. --remote=origin --push
            } catch {
                Write-Host "gh CLI未安装或未配置" -ForegroundColor Red
                Write-Host "请访问 https://cli.github.com/ 安装gh CLI"
            }
        }
        "3" {
            Write-Host "退出脚本" -ForegroundColor Yellow
            exit
        }
        default {
            Write-Host "无效选项" -ForegroundColor Red
        }
    }
}

Write-Host ""
Write-Host "=== 操作完成 ===" -ForegroundColor Green
