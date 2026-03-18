import streamlit as st
import pandas as pd
import plotly.express as px
from datetime import date
import database as db

st.set_page_config(page_title="Data Scientist Expense Tracker", page_icon="📊", layout="wide")

# Custom CSS for a clean, professional data-app look
st.markdown("""
<style>
    .reportview-container {
        background: #f0f2f6;
    }
    .main .block-container {
        padding-top: 2rem;
    }
    h1 {
        color: #1f77b4;
    }
</style>
""", unsafe_allow_html=True)

st.title("💸 Daily Expense Tracker")
st.markdown("A streamlined expense tracking tool built with Streamlit, Pandas, and SQLite.")

# Sidebar - Add Expense
st.sidebar.header("Add New Expense")
with st.sidebar.form("expense_form", clear_on_submit=True):
    expense_date = st.date_input("Date", value=date.today())
    category = st.selectbox("Category", ["Food & Dining", "Transportation", "Housing", "Utilities", "Entertainment", "Shopping", "Health", "Education", "Other"])
    amount = st.number_input("Amount (₹)", min_value=1, format="%d", step=1)
    description = st.text_input("Description (Optional)")
    
    submitted = st.form_submit_button("Record Expense")
    if submitted:
        db.add_expense(expense_date.strftime("%Y-%m-%d"), category, amount, description)
        st.sidebar.success("Expense added successfully!")

# Load Data
df = db.get_all_expenses()

if not df.empty:
    df['date'] = pd.to_datetime(df['date'])
    df['amount'] = pd.to_numeric(df['amount'])
    
    # KPIs
    st.subheader("Overview Metrics")
    col1, col2, col3 = st.columns(3)
    
    total_spend = df['amount'].sum()
    
    current_month = date.today().replace(day=1)
    # Using Timestamp to compare with pandas datetime objects correctly
    df_current_month = df[df['date'] >= pd.Timestamp(current_month)]
    month_spend = df_current_month['amount'].sum()
    
    most_expensive_category = df.groupby('category')['amount'].sum().idxmax()
    
    col1.metric("Total Expenses", f"₹{int(total_spend):,}")
    col2.metric("This Month", f"₹{int(month_spend):,}")
    col3.metric("Top Category", most_expensive_category)
    
    st.divider()
    
    # Charts
    st.subheader("Expense Analysis")
    chart_col1, chart_col2 = st.columns(2)
    
    # Category Pie Chart
    cat_df = df.groupby('category')['amount'].sum().reset_index()
    fig_pie = px.pie(cat_df, values='amount', names='category', title="Expenses by Category", 
                     hole=0.4, color_discrete_sequence=px.colors.qualitative.Pastel)
    fig_pie.update_traces(textposition='inside', textinfo='percent+label')
    chart_col1.plotly_chart(fig_pie, use_container_width=True)
    
    # Time Series Bar Chart
    daily_df = df.groupby(df['date'].dt.date)['amount'].sum().reset_index()
    fig_bar = px.bar(daily_df, x='date', y='amount', title="Daily Spending Trend",
                     labels={'date': 'Date', 'amount': 'Amount (₹)'},
                     color_discrete_sequence=['#1f77b4'])
    chart_col2.plotly_chart(fig_bar, use_container_width=True)
    
    st.divider()
    
    # Data Table
    st.subheader("Recent Transactions")
    
    # Action buttons for data table
    display_df = df.copy()
    display_df['date'] = display_df['date'].dt.strftime('%Y-%m-%d')
    st.dataframe(
        display_df[['id', 'date', 'category', 'amount', 'description']].set_index('id'),
        use_container_width=True
    )
    
    # Delete functionality
    with st.expander("Manage Expenses"):
        del_col1, del_col2 = st.columns([1, 3])
        expense_to_delete = del_col1.number_input("Expense ID to delete", min_value=1, step=1)
        if del_col1.button("Delete Expense"):
            # Check if exists
            if expense_to_delete in df['id'].values:
                db.delete_expense(expense_to_delete)
                st.success(f"Deleted expense ID {expense_to_delete}")
                st.rerun()
            else:
                st.error("Expense ID not found")

else:
    st.info("No expenses recorded yet. Use the sidebar to add your first expense!")
