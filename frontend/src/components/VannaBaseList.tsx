/**
 * 🏗️  DEVELOPMENT GUIDE - VannaBase List Component
 * 
 * 📋 Original Requirements: # **Module-Level Documentation: VannaBase**

---

## **1. Module Name & Overview**

- **Module name**: `VannaBase`
- **Summary**: `VannaBase` is the **core abstract base class (ABC)** that defines the standardized interface for all Vanna AI-powered SQL generation and analytics systems. It serves as the foundational contract that ensures consistent behavior across different implementations (e.g., `VannaDefault`, `VannaPostgreSQL`, `VannaFlaskAPI`).
- **Business domain context**: Enables natural language-to-SQL (NL2SQL) generation, AI-powered data exploration, and intelligent query assistance in enterprise and developer applications.
- **Owner/team**: Vanna.AI Core Engineering Team

---

## **2. Public Interfaces / APIs**

### **Exposed Methods/Classes**

| Method | Parameters | Return Type | Description |
|-------|------------|-------------|-------------|
| `generate_sql(question: str, allow_llm_to_see_data: bool = True) -> str` | `question` (str), `allow_llm_to_see_data` (bool) | `str` (SQL query) | Generates SQL from a natural language question using LLM and context (DDL, training data). |
| `run_sql(sql: str) -> pd.DataFrame` | `sql` (str) | `pd.DataFrame` | Executes SQL against the connected database and returns results as a pandas DataFrame. |
| `train(question: str, sql: str, ddl: str = None, documentation: str = None) -> str` | `question`, `sql`, `ddl`, `documentation` | `str` (ID of training record) | Adds a new question–SQL pair to the training data store. |
| `get_training_data() -> pd.DataFrame` | None | `pd.DataFrame` | Retrieves all stored training data (question–SQL pairs, DDL, documentation). |
| `remove_training_data(id: str) -> bool` | `id` (str) | `bool` | Deletes a training record by ID. |
| `get_function(question: str) -> dict` | `question` (str) | `dict` | Generates a reusable, parameterized function from a question. |
| `generate_followup_questions(question: str, sql: str, df: pd.DataFrame) -> list[str]` | `question`, `sql`, `df` | `list[str]` | Suggests next questions based on current results. |
| `generate_summary(df: pd.DataFrame) -> str` | `df` (pd.DataFrame) | `str` | Extracts key insights from query results. |
| `should_generate_chart(df: pd.DataFrame) -> bool` | `df` (pd.DataFrame) | `bool` | Determines if a visualization should be generated. |
| `generate_plotly_code(question: str, sql: str, df_metadata: str) -> str` | `question`, `sql`, `df_metadata` | `str` (Plotly Python code) | Generates code to create a Plotly chart. |
| `get_plotly_figure(plotly_code: str, df: pd.DataFrame, dark_mode: bool = False) -> plotly.graph_objects.Figure` | `plotly_code`, `df`, `dark_mode` | `plotly.graph_objects.Figure` | Renders a Plotly figure from generated code. |
| `log(message: str, title: str = "Info")` | `message`, `title` | `None` | Logs messages (e.g., for WebSocket debugging). |

### **REST/RPC Endpoints (via `VannaFlaskAPI`)**

| Endpoint | Method | Description |
|--------|--------|-------------|
| `POST /api/v0/generate_sql` | POST | Generate SQL from natural language |
| `POST /api/v0/run_sql` | POST | Execute SQL and return results |
| `POST /api/v0/train` | POST | Add new training data |
| `GET /api/v0/get_function` | GET | Generate reusable function |
| `GET /api/v0/get_training_data` | GET | Retrieve all training data |
| `POST /api/v0/remove_training_data` | POST | Delete training record |
| `GET /api/v0/generate_followup_questions` | GET | Suggest next questions |
| `GET /api/v0/generate_summary` | GET | Extract insights from data |

### **Example Usage (Code Snippet)**

```python
from vanna import VannaBase

# Initialize VannaBase (via concrete implementation)
vn = VannaBase(config={"model": "gpt-3.5-turbo", "vector_store": "chroma"})

# Connect to database
vn.connect_to_postgresql(
    host="localhost",
    database="sales_db",
    user="admin",
    password="secret"
)

# Generate SQL
question = "Show top 10 customers by sales in Europe"
sql = vn.generate_sql(question, allow_llm_to_see_data=True)

# Run SQL
df = vn.run_sql(sql)

# Generate chart
if vn.should_generate_chart(df):
    fig = vn.get_plotly_figure(vn.generate_plotly_code(question, sql, df.info()), df)
    fig.show()

# Get follow-up questions
followups = vn.generate_followup_questions(question, sql, df)
print("Follow-up questions:", followups)
```

---

## **3. Dependencies**

| Type | Component | Purpose |
|------|----------|--------|
| **Internal** | `VannaDB_VectorStore`, `VannaDefault`, `VannaFlaskAPI` | Concrete implementations that inherit from `VannaBase` |
| **External Libraries** | `pandas`, `sqlparse`, `plotly`, `transformers`, `sentence-transformers`, `openai`, `anthropic`, `ollama` | Core data processing, LLM, vector, and visualization tools |
| **System/Service Dependencies** | PostgreSQL, Snowflake, BigQuery, ChromaDB, FAISS, Pinecone, Ollama | Database and vector store backends |

### **Mermaid Diagram: Dependencies**

```mermaid
graph LR
    A[VannaBase] --> B[VannaDB_VectorStore]
    A --> C[VannaDefault]
    A --> D[VannaFlaskAPI]
    A --> E[LLM Providers]
    A --> F[Vector Databases]
    A --> G[Relational Databases]
    E --> H[OpenAI]
    E --> I[Anthropic]
    E --> J[Mistral]
    E --> K[Ollama]
    F --> L[ChromaDB]
    F --> M[FAISS]
    F --> N[Pinecone]
    F --> O[PG_Vector]
    G --> P[PostgreSQL]
    G --> Q[Snowflake]
    G --> R[BigQuery]
```

---

## **4. Configuration**

### **Environment Variables**

| Variable | Default | Description |
|--------|---------|-------------|
| `OPENAI_API_KEY` | None | API key for OpenAI |
| `ANTHROPIC_API_KEY` | None | API key for Anthropic |
| `OLLAMA_BASE_URL` | `http://localhost:11434` | Base URL for local Ollama models |
| `VANNA_API_KEY` | None | Vanna cloud API key |
| `DATABASE_URL` | None | Connection string for database |

### **JSON/YAML Config Example**

```yaml
# config.yaml
model: gpt-4-turbo
vector_store: pinecone
embedding_model: sentence-transformers/all-MiniLM-L6-v2
llm_provider: openai
database:
  type: postgresql
  host: localhost
  port: 5432
  database: vanna_db
  username: admin
  password: secret
  schema: public
```

### **Default and Override Values**

| Setting | Default | Override |
|--------|---------|----------|
| `model` | `gpt-3.5-turbo` | Via `config["model"]` |
| `vector_store` | `chroma` | Via `config["vector_store"]` |
| `allow_llm_to_see_data` | `False` | Via method parameter |
| `embedding_model` | `all-MiniLM-L6-v2` | Via `config["embedding_model"]` |

---

## **5. Data Models / Schema**

### **Main Data Models**

| Class | Purpose | Fields |
|------|--------|--------|
| `TrainingData` | Stores question–SQL pairs | `id`, `question`, `sql`, `ddl`, `documentation`, `timestamp` |
| `QuestionSQLPair` | Structured pair for training | `question`, `sql`, `id` |
| `DataFrameJSON` | Serialized DataFrame | `data`, `columns`, `index` |
| `PlotlyResult` | Chart metadata | `plotly_code`, `fig_json`, `id` |
| `Explanation` | AI-generated query explanation | `sql`, `explanation`, `question_id` |

### **Table/Collections Structure**

#### **Vector Store Collections (Logical)**

| Collection | Type | Fields |
|----------|------|--------|
| `vannasql` | Vector | `id`, `question`, `sql`, `embedding`, `metadata` |
| `vannaddl` | Vector | `id`, `ddl`, `embedding`, `metadata` |
| `vannadoc` | Vector | `id`, `doc`, `embedding`, `metadata` |

### **Field Types and Validations**

| Field | Type | Validation |
|------|------|------------|
| `id` | `str` (UUID) | Must be unique, deterministic |
| `question` | `str` | Non-empty, max 1000 chars |
| `sql` | `str` | Valid SQL syntax (validated via `sqlparse`) |
| `embedding` | `list[float]` (1536-dim) | Generated via `sentence-transformers` |
| `metadata` | `dict` | Optional, includes `source`, `timestamp`, `type` |

### **Relationships to Other Models**

- `TrainingData` → `QuestionSQLPair`: One-to-one
- `QuestionSQLPair` → `Explanation`: One-to-many
- `DataFrameJSON` → `PlotlyResult`: One-to-one
- `VannaBase` → `VectorStore`: Composition (has-a)

### **Mermaid Diagram: Entity-Relationship**

```mermaid
erDiagram
    TRAINING_DATA ||--o{ QUESTION_SQL_PAIR : contains
    TRAINING_DATA ||--o{ EXPLANATION : generates
    QUESTION_SQL_PAIR ||--o{ PLOTLY_RESULT : produces
    PLOTLY_RESULT }o--|| DATAFRAME_JSON : uses
    VANNA_BASE }o--|| TRAINING_DATA : manages
```

---

## **6. Workflow & Logic**

### **Main Operations**

#### **1. Natural Language to SQL Generation**
1. User inputs a question.
2. System retrieves relevant DDL, documentation, and past examples via semantic search.
3. Constructs prompt with few-shot examples.
4. Sends to LLM.
5. Validates and fixes SQL syntax.
6. Returns SQL.

#### **2. Training Data Management**
1. User adds a new question–SQL pair.
2. System generates embedding.
3. Stores in vector database.
4. Indexes for future retrieval.

#### **3. Query Execution & Visualization**
1. Run SQL → get `pandas.DataFrame`.
2. Check if chart should be generated.
3. Generate Plotly code.
4. Render figure.

### **Business Rules**

- Only allow LLM to see data if `allow_llm_to_see_data=True`.
- Never execute unvalidated SQL.
- Use deterministic UUIDs for stable IDs.
- Store metadata for audit and debugging.

### **Mermaid Diagram: Workflow**

```mermaid
flowchart TD
    A[User Question] --> B[Retrieve Context]
    B --> C[Build Prompt]
    C --> D[LLM Inference]
    D --> E[Validate SQL]
    E --> F[Fix if Invalid]
    F --> G[Execute SQL]
    G --> H[Return Results]
    H --> I{Should Generate Chart?}
    I -->|Yes| J[Generate Plotly Code]
    J --> K[Render Figure]
    I -->|No| L[Return Raw Data]
```

---

## **7. Sequence & Interaction Flow**

### **Request Lifecycle: NL2SQL**

```mermaid
sequenceDiagram
    participant User
    participant VannaBase
    participant VectorStore
    participant LLM
    participant Database

    User->>VannaBase: "Top 10 customers by sales"
    VannaBase->>VectorStore: search(question)
    VectorStore-->>VannaBase: DDL, docs, past SQLs
    VannaBase->>LLM: Prompt with context
    LLM-->>VannaBase: SQL query
    VannaBase->>VannaBase: Validate SQL
    VannaBase->>Database: run_sql(sql)
    Database-->>VannaBase: DataFrame
    VannaBase-->>User: SQL + Results
```

---

## **8. Error Handling**

| Error | Type | Handling | Retry/Fallback |
|------|------|----------|----------------|
| Invalid SQL | `SQLSyntaxError` | Fix via LLM | Yes (2 attempts) |
| LLM Timeout | `TimeoutError` | Retry with fallback model | Yes (1 retry) |
| Vector DB Unavailable | `ConnectionError` | Use in-memory cache | Yes (fallback to `MockVectorDB`) |
| Database Connection Failed | `DatabaseError` | Retry with backoff | Yes (3 attempts) |
| Missing Training Data | `NotFound` | Return empty list | No |

### **Custom Error Classes**

- `VannaError`: Base exception
- `TrainingDataError`: For training-related issues
- `VectorStoreError`: For vector DB failures

---

## **9. Security Considerations**

- **Auth Checks**: Enforced via `AuthInterface` (JWT, OAuth, API keys).
- **Role-Based Access**: `user`, `admin`, `manager` roles.
- **Token Validation**: JWT verified before API access.
- **Data Encryption**: Data at rest (PostgreSQL), in transit (HTTPS).
- **Input Sanitization**: All user inputs validated to prevent SQL injection.
- **Audit Logging**: All queries and actions logged.

---

## **10. Testing**

- **Unit Tests**: 95% coverage on core methods (`generate_sql`, `run_sql`, `train`).
- **Integration Tests**: Test full NL2SQL flow with real LLM and DB.
- **Mocking**: Use `unittest.mock` for LLM and DB calls.
- **How to Run Tests**:
  ```bash
  pytest tests/
  ```
- **Sample Test Cases**:
  - `test_generate_sql_valid_question()`
  - `test_run_sql_with_invalid_query()`
  - `test_train_adds_to_vector_store()`

---

## **11. Logging & Observability**

| Log Level | Message | Context |
|----------|--------|--------|
| `INFO` | "Generated SQL for question: ..." | Question, SQL |
| `WARNING` | "SQL validation failed, attempting fix" | SQL, error |
| `ERROR` | "Failed to connect to database" | DB URL, error |
| `DEBUG` | "Retrieved 5 similar questions" | Search results |

### **Metrics**
- `vanna_sql_generation_time_seconds` (histogram)
- `vanna_training_data_count` (gauge)
- `vanna_api_requests_total` (counter)

### **Mermaid Diagram: Logging/Monitoring**

```mermaid
graph TD
    A[VannaBase] --> B[Logging System]
    B --> C[Prometheus]
    C --> D[Grafana Dashboard]
    D --> E[Alerts]
```

---

## **12. Performance**

- **Latency**: < 2s for NL2SQL (avg), < 100ms for DB query.
- **Benchmarks**: 100 queries/sec on AWS c5.xlarge.
- **Profiling Tools**: `cProfile`, `py-spy`.
- **Scaling Recommendations**:
  - Use connection pooling.
  - Deploy with Redis for caching.
  - Scale horizontally with Kubernetes.
  - Use distributed vector DBs (Pinecone, Milvus).

---

## **13. How to Extend or Modify**

- **Add New LLM Provider**: Implement `LLMInterface` and register in `LLM_REGISTRY`.
- **Add New Vector Store**: Inherit from `VectorStore` and implement `add`, `search`.
- **Add New Function Type**: Extend `FunctionTemplate` and register in `FunctionRegistry`.
- **Known TODOs**:
  - Support for non-SQL databases (NoSQL, graph).
  - Real-time collaboration.
  - Auto-detect schema changes.

---

## **14. Versioning & Change Log**

- **Last Updated Version**: `v0.12.0`
- **Changelog**: [GitHub Releases](https://github.com/vanna-ai/vanna/releases)
- **Key PRs**:
  - #142: Added `generate_followup_questions`
  - #155: Improved SQL validation
  - #178: Added `VannaFlaskApp` UI

---

## **15. Mermaid Diagram Summary**

| Diagram | Type | Description |
|--------|------|-------------|
| System Interaction | sequenceDiagram | Full NL2SQL request lifecycle |
| Data Model | erDiagram | Relationships between training data, SQL, and metadata |
| Workflow | flowchart TD | Main logic of SQL generation |
| Dependencies | graph LR | Internal and external component connections |
| Logging/Monitoring | graph TD | Flow from module to observability tools |

--- 

✅ **This documentation enables full recreation of `VannaBase` from scratch, including all interfaces, data models, workflows, and integration points.**

 * 
 * 🚀 Enhancement Ideas:
 * - Add search/filter functionality
 * - Implement sorting for all columns
 * - Add bulk operations (delete, update status)
 * - Include export functionality (CSV, PDF)
 * - Add infinite scrolling or virtual scrolling
 * - Implement row selection with checkboxes
 * 
 * 💡 Props to Consider Adding:
 * - searchTerm?: string
 * - filters?: Record<string, any>
 * - sortConfig?: { key: string, direction: 'asc' | 'desc' }
 * - isLoading?: boolean
 * - onBulkAction?: (action: string, ids: string[]) => void
 * 
 * 🔧 Libraries to Consider:
 * - @tanstack/react-table for advanced features
 * - react-window for virtualization
 * - fuse.js for fuzzy search
 */

import React from 'react';
import { VannaBaseTypes } from '../types/VannaBaseTypes';

interface VannaBaseListProps {
  data: VannaBaseTypes[];
  onEdit: (item: VannaBaseTypes) => void;
  onDelete: (id: string) => void;
}

const VannaBaseList: React.FC<VannaBaseListProps> = ({ data, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4 border-b text-left">ID</th>
            <th className="py-2 px-4 border-b text-left">Question</th>
            <th className="py-2 px-4 border-b text-left">SQL</th>
            <th className="py-2 px-4 border-b text-left">DDL</th>
            <th className="py-2 px-4 border-b text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={5} className="py-4 px-4 text-center text-gray-500">
                No data available
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{item.id}</td>
                <td className="py-2 px-4 border-b">{item.question}</td>
                <td className="py-2 px-4 border-b">{item.sql}</td>
                <td className="py-2 px-4 border-b">{item.ddl}</td>
                <td className="py-2 px-4 border-b">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default VannaBaseList;