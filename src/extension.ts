import * as vscode from 'vscode';

/**
 * 扩展激活时调用
 * @param context - 扩展上下文
 */
export function activate(context: vscode.ExtensionContext): void {
    console.log('Number Sequence 扩展已激活');

    // 注册命令：插入数字序列
    const disposable = vscode.commands.registerCommand(
        'number-sequence.insertSequence',
        insertNumberSequence
    );

    context.subscriptions.push(disposable);
}

/**
 * 插入数字序列的核心逻辑
 */
async function insertNumberSequence(): Promise<void> {
    const editor = vscode.window.activeTextEditor;

    if (!editor) {
        vscode.window.showInformationMessage('请先打开一个文件');
        return;
    }

    const selections = editor.selections;

    // 检查是否有光标选择
    if (selections.length < 1) {
        vscode.window.showInformationMessage('请先在编辑器中选择至少一个位置');
        return;
    }

    // 获取用户输入的起始数字
    const input = await vscode.window.showInputBox({
        prompt: `检测到 ${selections.length} 个光标位置，请输入起始数字`,
        placeHolder: '例如: 1 或 3',
        validateInput: validateNumberInput
    });

    if (input === undefined) {
        // 用户取消了输入
        return;
    }

    const startNumber = parseInt(input.trim(), 10);

    // 按选择位置排序（从上到下，从左到右）
    const sortedSelections = sortSelections([...selections]);

    // 编辑文档，在每个选择位置插入递增数字
    const success = await editor.edit((editBuilder) => {
        sortedSelections.forEach((selection, index) => {
            const number = startNumber + index;
            const numberString = number.toString();

            if (selection.isEmpty) {
                // 如果没有选中文本，直接插入数字
                editBuilder.insert(selection.start, numberString);
            } else {
                // 如果有选中文本，替换为数字
                editBuilder.replace(selection, numberString);
            }
        });
    });

    if (success) {
        const endNumber = startNumber + selections.length - 1;
        vscode.window.showInformationMessage(
            `已在 ${selections.length} 个位置插入数字序列: ${startNumber} ~ ${endNumber}`
        );
    }
}

/**
 * 验证用户输入是否为有效数字
 * @param value - 用户输入值
 * @returns 错误信息或 null（验证通过）
 */
function validateNumberInput(value: string | undefined): string | null {
    if (value === undefined || value.trim() === '') {
        return '请输入一个数字';
    }

    const trimmedValue = value.trim();
    const num = parseInt(trimmedValue, 10);

    if (isNaN(num)) {
        return '请输入有效的整数';
    }

    // 检查是否为有效整数格式（避免 "1.5" 被解析为 1）
    if (!/^-?\d+$/.test(trimmedValue)) {
        return '请输入有效的整数';
    }

    return null;
}

/**
 * 按位置排序选择（从上到下，从左到右）
 * @param selections - 选择数组
 * @returns 排序后的选择数组
 */
function sortSelections(selections: vscode.Selection[]): vscode.Selection[] {
    return selections.sort((a, b) => {
        if (a.start.line !== b.start.line) {
            return a.start.line - b.start.line;
        }
        return a.start.character - b.start.character;
    });
}

/**
 * 扩展停用时调用
 */
export function deactivate(): void {
    console.log('Number Sequence 扩展已停用');
}
