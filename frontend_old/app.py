import streamlit as st

st.set_page_config(
    page_title="KNOVIQ AI",
    page_icon="🤖",
    layout="wide"
)

st.title("🤖 KNOVIQ AI")
st.write("Your AI Powered Knowledge Assistant")

st.divider()

question = st.text_input(
    "Ask Anything",
    placeholder="Search documents or ask anything..."
)
col1, col2 = st.columns(2)

with col1:
    st.button("📤 Upload Documents", use_container_width=True)

with col2:
    st.button("💬 Ask a Question", use_container_width=True)

    st.write("")

col1, col2, col3, col4 = st.columns(4)

with col1:
    st.metric("📄 Documents", "0")

with col2:
    st.metric("❓ Questions", "0")

with col3:
    st.metric("💬 Answers", "0")

with col4:
    st.metric("🧠 Embeddings", "0")

    st.write("")
st.subheader("📄 Recent Documents")

st.container(border=True)

st.write("• Machine Learning Notes.pdf")
st.write("• Deep Learning Guide.pdf")
st.write("• AI Research Papers.pdf")

st.sidebar.title("🤖 KNOVIQ AI")

st.sidebar.markdown("---")

st.sidebar.button("🏠 Dashboard")

st.sidebar.button("📄 Documents")

st.sidebar.button("💬 Chat")

st.sidebar.button("🕘 History")

st.sidebar.button("⚙️ Settings")