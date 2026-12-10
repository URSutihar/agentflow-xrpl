import React, { useState } from 'react';
import { VscChevronDown, VscChevronRight, VscClose } from 'react-icons/vsc';
import { 
  FiPlay, FiDatabase, FiSend, FiCheck, FiBell, FiSettings, 
  FiSlack, FiFileText, FiUserCheck, FiTrello, FiDollarSign,
  FiCpu, FiServer, FiFile, FiKey, FiBarChart2, 
  FiTarget, FiMessageSquare, FiLayers, FiBook, FiCode, FiMail, FiClock
} from 'react-icons/fi';
import './NodesSidebar.css';

interface NodesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onAddNode: (nodeItem: NodeItem) => void;
}

interface NodeCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  nodes: NodeItem[];
}

interface NodeItem {
  id: string;
  type: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  color: string;
  method?: string; // HTTP method for API nodes
}

const nodeCategories: NodeCategory[] = [
  {
    id: 'general',
    title: 'General',
    icon: <FiLayers size={16} />,
    nodes: [
      {
        id: 'general-application-form',
        type: 'form',
        label: 'Application Form',
        icon: <FiFileText size={14} />,
        description: 'Collect applicant information and documents',
        color: '#6366f1',
      },
      {
        id: 'general-ai-summary',
        type: 'ai-summary',
        label: 'AI Summary',
        icon: <FiCpu size={14} />,
        description: 'Generate a summary of the application using AI',
        color: '#10b981',
      },
      {
        id: 'general-if-else',
        type: 'logic',
        label: 'If-Else Logic',
        icon: <FiCode size={14} />,
        description: 'Add conditional logic to your workflow',
        color: '#f59e42',
      },
      {
        id: 'general-custom-node',
        type: 'custom',
        label: 'Custom Node',
        icon: <FiSettings size={14} />,
        description: 'Create a custom node for advanced use cases',
        color: '#e11d48',
      },
      {
        id: 'general-email-notification',
        type: 'notification',
        label: 'Email Notification',
        icon: <FiMail size={14} />,
        description: 'Send an email notification to stakeholders',
        color: '#3b82f6',
      },
      {
        id: 'general-wait-timer',
        type: 'timer',
        label: 'Wait/Timer',
        icon: <FiClock size={14} />,
        description: 'Pause workflow for a set duration',
        color: '#fbbf24',
      },
    ],
  },
  {
    id: 'nugen',
    title: 'Nugen',
    icon: <FiCpu size={16} />,
    nodes: [
      // Models
      {
        id: 'nugen-list-models',
        type: 'api',
        label: 'List Models',
        icon: <FiServer size={14} />,
        description: 'Get list of available models',
        color: '#3b82f6',
        method: 'GET'
      },
      // Agents
      {
        id: 'nugen-create-agent',
        type: 'api',
        label: 'Create Agent',
        icon: <FiServer size={14} />,
        description: 'Create a new agent',
        color: '#3b82f6',
        method: 'POST'
      },
      {
        id: 'nugen-list-agents',
        type: 'api',
        label: 'List Agents',
        icon: <FiServer size={14} />,
        description: 'Get list of agents',
        color: '#3b82f6',
        method: 'GET'
      },
      {
        id: 'nugen-get-agent',
        type: 'api',
        label: 'Get Agent',
        icon: <FiServer size={14} />,
        description: 'Get agent details',
        color: '#3b82f6',
        method: 'GET'
      },
      {
        id: 'nugen-delete-agent',
        type: 'api',
        label: 'Delete Agent',
        icon: <FiServer size={14} />,
        description: 'Delete an agent',
        color: '#3b82f6',
        method: 'DELETE'
      },
      {
        id: 'nugen-update-agent',
        type: 'api',
        label: 'Update Agent',
        icon: <FiServer size={14} />,
        description: 'Update agent details',
        color: '#3b82f6',
        method: 'PATCH'
      },
      {
        id: 'nugen-agent-usage',
        type: 'api',
        label: 'Get Usage Stats',
        icon: <FiServer size={14} />,
        description: 'Get agent usage statistics',
        color: '#3b82f6',
        method: 'GET'
      },
      {
        id: 'nugen-agent-models',
        type: 'api',
        label: 'Get Available Models',
        icon: <FiServer size={14} />,
        description: 'Get models available to agent',
        color: '#3b82f6',
        method: 'GET'
      },
      {
        id: 'nugen-run-agent',
        type: 'api',
        label: 'Run Agent',
        icon: <FiServer size={14} />,
        description: 'Execute agent workflow',
        color: '#3b82f6',
        method: 'POST'
      },
      // Documents
      {
        id: 'nugen-list-documents',
        type: 'api',
        label: 'List Documents',
        icon: <FiFile size={14} />,
        description: 'Get list of documents',
        color: '#3b82f6',
        method: 'GET'
      },
      {
        id: 'nugen-upload-document',
        type: 'api',
        label: 'Upload Document',
        icon: <FiFile size={14} />,
        description: 'Upload a new document',
        color: '#3b82f6',
        method: 'POST'
      },
      {
        id: 'nugen-update-document',
        type: 'api',
        label: 'Update Document Categories',
        icon: <FiFile size={14} />,
        description: 'Update document categories',
        color: '#3b82f6',
        method: 'PUT'
      },
      {
        id: 'nugen-download-document',
        type: 'api',
        label: 'Download Document',
        icon: <FiFile size={14} />,
        description: 'Download a document',
        color: '#3b82f6',
        method: 'GET'
      },
      {
        id: 'nugen-delete-document',
        type: 'api',
        label: 'Delete Document',
        icon: <FiFile size={14} />,
        description: 'Delete a document',
        color: '#3b82f6',
        method: 'DELETE'
      },
      // API Keys
      {
        id: 'nugen-list-keys',
        type: 'api',
        label: 'List API Keys',
        icon: <FiKey size={14} />,
        description: 'Get list of API keys',
        color: '#3b82f6',
        method: 'GET'
      },
      {
        id: 'nugen-create-key',
        type: 'api',
        label: 'Create API Key',
        icon: <FiKey size={14} />,
        description: 'Create a new API key',
        color: '#3b82f6',
        method: 'POST'
      },
      {
        id: 'nugen-update-key',
        type: 'api',
        label: 'Update API Key',
        icon: <FiKey size={14} />,
        description: 'Update API key details',
        color: '#3b82f6',
        method: 'PUT'
      },
      {
        id: 'nugen-delete-key',
        type: 'api',
        label: 'Delete API Key',
        icon: <FiKey size={14} />,
        description: 'Delete an API key',
        color: '#3b82f6',
        method: 'POST'
      },
      // Benchmark
      {
        id: 'nugen-create-benchmark',
        type: 'api',
        label: 'Create Benchmark Task',
        icon: <FiBarChart2 size={14} />,
        description: 'Create a new benchmark task',
        color: '#3b82f6',
        method: 'POST'
      },
      {
        id: 'nugen-benchmark-status',
        type: 'api',
        label: 'Get Benchmark Status',
        icon: <FiBarChart2 size={14} />,
        description: 'Get benchmark task status',
        color: '#3b82f6',
        method: 'GET'
      },
      // Synthetic Data
      {
        id: 'nugen-create-synthetic',
        type: 'api',
        label: 'Create Synthetic Data',
        icon: <FiDatabase size={14} />,
        description: 'Create synthetic data',
        color: '#3b82f6',
        method: 'POST'
      },
      {
        id: 'nugen-synthetic-status',
        type: 'api',
        label: 'Get Synthetic Data Status',
        icon: <FiDatabase size={14} />,
        description: 'Get synthetic data status',
        color: '#3b82f6',
        method: 'GET'
      },
      // Alignment Project
      {
        id: 'nugen-create-alignment',
        type: 'api',
        label: 'Create Alignment Project Task',
        icon: <FiTarget size={14} />,
        description: 'Create alignment project task',
        color: '#3b82f6',
        method: 'POST'
      },
      {
        id: 'nugen-alignment-status',
        type: 'api',
        label: 'Get Alignment Project Status',
        icon: <FiTarget size={14} />,
        description: 'Get alignment project status',
        color: '#3b82f6',
        method: 'GET'
      },
      // Inference
      {
        id: 'nugen-text-embeddings',
        type: 'api',
        label: 'Generate Text Embeddings',
        icon: <FiMessageSquare size={14} />,
        description: 'Generate text embeddings',
        color: '#3b82f6',
        method: 'POST'
      },
      {
        id: 'nugen-vision-chat',
        type: 'api',
        label: 'Generate Vision-Language Chat',
        icon: <FiMessageSquare size={14} />,
        description: 'Generate vision-language chat completions',
        color: '#3b82f6',
        method: 'POST'
      },
      {
        id: 'nugen-stream-text',
        type: 'api',
        label: 'Generate Streaming Text',
        icon: <FiMessageSquare size={14} />,
        description: 'Generate streaming text completions',
        color: '#3b82f6',
        method: 'POST'
      },
      {
        id: 'nugen-stream-chat',
        type: 'api',
        label: 'Generate Streaming Chat',
        icon: <FiMessageSquare size={14} />,
        description: 'Generate streaming chat completions',
        color: '#3b82f6',
        method: 'POST'
      }
    ]
  },
  {
    id: 'ledger',
    title: 'Ledger',
    icon: <FiLayers size={16} />,
    nodes: [
      // NGO Example
      {
        id: 'ui-form',
        type: 'form',
        label: 'UI Form',
        icon: <FiFileText size={14} />,
        description: 'A form for collecting user input',
        color: '#93d6a7'
      },
      {
        id: 'identity-verification', 
        type: 'verify',
        label: 'Identity Verification (DID)',
        icon: <FiUserCheck size={14} />,
        description: 'User identity verification',
        color: '#93d6a7'
      },
      {
        id: 'escrow-account', 
        type: 'account',
        label: 'Escrow Account',
        icon: <FiTrello size={14} />,
        description: 'Escrow account creation and release',
        color: '#93d6a7'
      },
      {
        id: 'transaction-monitoring', 
        type: 'transaction',
        label: 'Transaction Monitoring',
        icon: <FiDollarSign size={14} />,
        description: 'Transaction monitoring and summary',
        color: '#93d6a7'
      },
      // Triggers
      {
        id: 'xrpl-payment-trigger',
        type: 'trigger',
        label: 'XRPL Payment',
        icon: <FiPlay size={14} />,
        description: 'Trigger when XRPL payment is received',
        color: '#2c3e50'
      },
      {
        id: 'xrpl-account-trigger', 
        type: 'trigger',
        label: 'Account Monitor',
        icon: <FiPlay size={14} />,
        description: 'Monitor XRPL account for changes',
        color: '#2c3e50'
      },
      // XRPL Operations
      {
        id: 'xrpl-send-payment',
        type: 'action',
        label: 'Send Payment',
        icon: <FiSend size={14} />,
        description: 'Send XRP or token payment',
        color: 'var(--accent-purple)'
      },
      {
        id: 'xrpl-get-balance',
        type: 'action', 
        label: 'Get Balance',
        icon: <FiDatabase size={14} />,
        description: 'Retrieve account balance',
        color: 'var(--accent-purple)'
      },
      {
        id: 'xrpl-validate-tx',
        type: 'action',
        label: 'Validate Transaction',
        icon: <FiCheck size={14} />,
        description: 'Validate transaction details',
        color: 'var(--accent-purple)'
      },
      // Utilities
      {
        id: 'notification',
        type: 'action',
        label: 'Send Notification',
        icon: <FiBell size={14} />,
        description: 'Send email/webhook notification',
        color: '#ef4444'
      },
      {
        id: 'condition',
        type: 'logic',
        label: 'Condition',
        icon: <FiCheck size={14} />,
        description: 'Conditional logic flow',
        color: '#f59e0b'
      }
    ]
  }
];

// Group nodes by subcategory for display
const nodeSubcategories = {
  nugen: {
    'Models': ['nugen-list-models'],
    'Agents': [
      'nugen-create-agent', 'nugen-list-agents', 'nugen-get-agent', 
      'nugen-delete-agent', 'nugen-update-agent', 'nugen-agent-usage',
      'nugen-agent-models', 'nugen-run-agent'
    ],
    'Documents': [
      'nugen-list-documents', 'nugen-upload-document', 'nugen-update-document',
      'nugen-download-document', 'nugen-delete-document'
    ],
    'API Keys': [
      'nugen-list-keys', 'nugen-create-key', 'nugen-update-key', 'nugen-delete-key'
    ],
    'Benchmark': [
      'nugen-create-benchmark', 'nugen-benchmark-status'
    ],
    'Synthetic Data': [
      'nugen-create-synthetic', 'nugen-synthetic-status'
    ],
    'Alignment Project': [
      'nugen-create-alignment', 'nugen-alignment-status'
    ],
    'Inference': [
      'nugen-text-embeddings', 'nugen-vision-chat', 'nugen-stream-text', 'nugen-stream-chat'
    ]
  },
  ledger: {
    'NGO Example': ['ui-form', 'identity-verification', 'escrow-account', 'transaction-monitoring'],
    'Triggers': ['xrpl-payment-trigger', 'xrpl-account-trigger'],
    'XRPL Operations': ['xrpl-send-payment', 'xrpl-get-balance', 'xrpl-validate-tx'],
    'Utilities': ['notification', 'condition']
  }
};

const NodesSidebar: React.FC<NodesSidebarProps> = ({ isOpen, onClose, onAddNode }) => {
  const [expandedCategories, setExpandedCategories] = useState<{ [key: string]: boolean }>({
    Nugen: true,
  });
  // Key by category:subcategory for unique subcategory expansion
  const [expandedSubcategories, setExpandedSubcategories] = useState<{ [key: string]: boolean }>({});

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const toggleSubcategory = (categoryId: string, subcategory: string) => {
    const key = `${categoryId}:${subcategory}`;
    setExpandedSubcategories(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const onDragStart = (event: React.DragEvent, nodeItem: NodeItem) => {
    console.log('Drag started for:', nodeItem.label);
    
    const nodeData = {
      type: nodeItem.type,
      data: { 
        label: nodeItem.label,
        description: nodeItem.description,
        method: nodeItem.method
      },
      style: {
        background: nodeItem.color,
        color: 'white',
        border: `1px solid ${nodeItem.color}`,
        borderRadius: '8px',
        fontSize: '12px',
        fontWeight: '500',
        padding: '8px 12px',
        minWidth: '120px',
        textAlign: 'center'
      }
    };
    
    event.dataTransfer.setData('application/reactflow', JSON.stringify(nodeData));
    event.dataTransfer.effectAllowed = 'move';
    
    // Improved drag image
    try {
      const dragImage = document.createElement('div');
      dragImage.innerHTML = nodeItem.label;
      dragImage.style.cssText = `
        position: absolute;
        top: -1000px;
        left: -1000px;
        background: ${nodeItem.color};
        color: white;
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 500;
        min-width: 120px;
        text-align: center;
        transform: rotate(5deg);
        opacity: 0.8;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        border: 1px solid ${nodeItem.color};
      `;
      document.body.appendChild(dragImage);
      event.dataTransfer.setDragImage(dragImage, 60, 20);
      setTimeout(() => document.body.removeChild(dragImage), 0);
    } catch (e) {
      console.error('Error creating drag image:', e);
    }
  };

  const onNodeClick = (nodeItem: NodeItem) => {
    onAddNode(nodeItem);
  };

  return (
    <div className={`nodes-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h2>Nodes</h2>
        <button className="close-button" onClick={onClose}>
          <VscClose size={20} />
        </button>
      </div>
      
      <div className="sidebar-content">
        {nodeCategories.map(category => (
          <div key={category.id} className="category-section">
            <div 
              className="category-header" 
              onClick={() => toggleCategory(category.id)}
            >
              <div className="category-title">
                {category.icon}
                <span>{category.title}</span>
              </div>
              {expandedCategories[category.id] ? (
                <VscChevronDown size={16} />
              ) : (
                <VscChevronRight size={16} />
              )}
            </div>
            
            {expandedCategories[category.id] && (
              category.id in nodeSubcategories ? (
                // Has subcategories: render as before
                <div className="subcategories">
                  {Object.entries(nodeSubcategories[category.id as keyof typeof nodeSubcategories]).map(([subcategory, nodeIds]) => {
                    const subKey = `${category.id}:${subcategory}`;
                    return (
                      <div key={subcategory} className="subcategory-section">
                        <div 
                          className="subcategory-header"
                          onClick={() => toggleSubcategory(category.id, subcategory)}
                        >
                          <div className="subcategory-title">
                            <span>{subcategory}</span>
                          </div>
                          {/* Always show chevron, direction depends on open/closed */}
                          {expandedSubcategories[subKey] ? (
                            <VscChevronDown size={14} />
                          ) : (
                            <VscChevronRight size={14} />
                          )}
                        </div>
                        {expandedSubcategories[subKey] && (
                          <div className="node-list">
                            {nodeIds.map(nodeId => {
                              const nodeItem = category.nodes.find(node => node.id === nodeId);
                              if (!nodeItem) return null;
                              return (
                                <div
                                  key={nodeItem.id}
                                  className="node-item"
                                  draggable
                                  onDragStart={(e) => onDragStart(e, nodeItem)}
                                  onClick={() => onNodeClick(nodeItem)}
                                >
                                  <div className="node-icon">{nodeItem.icon}</div>
                                  <div className="node-info">
                                    <div className="node-label">
                                      {nodeItem.method && (
                                        <span className="node-method">{nodeItem.method}</span>
                                      )}
                                      {nodeItem.label}
                                    </div>
                                    <div className="node-description">{nodeItem.description}</div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                // No subcategories: render nodes directly
                <div className="node-list">
                  {category.nodes.map(nodeItem => (
                    <div
                      key={nodeItem.id}
                      className="node-item"
                      draggable
                      onDragStart={(e) => onDragStart(e, nodeItem)}
                      onClick={() => onNodeClick(nodeItem)}
                    >
                      <div className="node-icon">{nodeItem.icon}</div>
                      <div className="node-info">
                        <div className="node-label">
                          {nodeItem.method && (
                            <span className="node-method">{nodeItem.method}</span>
                          )}
                          {nodeItem.label}
                        </div>
                        <div className="node-description">{nodeItem.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NodesSidebar; 