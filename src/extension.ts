import * as vscode from 'vscode';

class YouCanDoItProvider implements vscode.TreeDataProvider<YouCanDoItItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<YouCanDoItItem | undefined | null | void> = new vscode.EventEmitter<YouCanDoItItem | undefined | null | void>();
  readonly onDidChangeTreeData: vscode.Event<YouCanDoItItem | undefined | null | void> = this._onDidChangeTreeData.event;

  constructor() {}

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: YouCanDoItItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: YouCanDoItItem): Thenable<YouCanDoItItem[]> {
    if (!element) {
      // Root level - return the motivational message
      return Promise.resolve([
        new YouCanDoItItem(
          "You can do it! 💪",
          vscode.TreeItemCollapsibleState.None
        ),
        new YouCanDoItItem(
          "Keep going! 🚀",
          vscode.TreeItemCollapsibleState.None
        ),
        new YouCanDoItItem(
          "Believe in yourself! ⭐",
          vscode.TreeItemCollapsibleState.None
        )
      ]);
    }
    return Promise.resolve([]);
  }
}

class YouCanDoItItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState
  ) {
    super(label, collapsibleState);
    this.tooltip = this.label;
    this.description = "";
  }
}

export function activate(context: vscode.ExtensionContext) {
  const provider = new YouCanDoItProvider();
  
  // Register the tree view
  const treeView = vscode.window.createTreeView('youCanDoItView', {
    treeDataProvider: provider,
    showCollapseAll: false
  });

  // Register the simple move command
  const moveCommand = vscode.commands.registerCommand('youCanDoIt.moveSidebar', async () => {
    try {
      // Focus the view first
      await vscode.commands.executeCommand('youCanDoItView.focus');
      
      // Small delay to ensure focus is set
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Open the move dialog for user to select where they want it
      await vscode.commands.executeCommand('workbench.action.moveFocusedView');
      
    } catch (error) {
      vscode.window.showErrorMessage(`Failed to open move dialog: ${error}`);
    }
  });

  // Add subscriptions
  context.subscriptions.push(treeView);
  context.subscriptions.push(moveCommand);

  console.log('You Can Do It extension is now active!');
}

export function deactivate() {}
