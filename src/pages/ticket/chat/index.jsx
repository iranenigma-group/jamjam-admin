import { useParams } from "react-router";
import { useState, useEffect, useCallback } from "react";

import { Typography } from "@mui/material";

import { CONFIG } from "src/config-global";
import { DashboardContent } from "src/layouts/dashboard";
import { getTicketDetail, getTicketMessages } from "src/services/ticket";

import { Layout } from "./layout";
import { ChatMessageList } from "./chat-message-list";
import { ChatHeaderDetail } from "./chat-header-detail";
import { ChatMessageInput } from "./chat-message-input";
import { useCollapseNav } from "./hooks/use-collapse-nav";

const ChatPage = () => {


    const { id } = useParams();

    const formTitle = `${id ? "ویرایش" : "ساخت"} تیکت `

    const metadata = { title: `${formTitle} - ${CONFIG.site.name}` };
    const roomNav = useCollapseNav();

    const [ItemData, setItemData] = useState({})
    const [MessageList, setMessageList] = useState([])
    const [LoadingData, setLoadingData] = useState(false)


    const handleGetData = useCallback(async () => {

        if (!id) return;

        try {

            setLoadingData(true)

            const { data } = await getTicketDetail(id)
            setItemData(data)

        } catch (error) {

            console.log(error)

        } finally {
            setLoadingData(false)
        }

    }, [id])

    const handleGetMessages = useCallback(async () => {

        if (!id) return;

        try {

            setLoadingData(true)

            const { data } = await getTicketMessages({
                ticket_id: id,
                size: 50
            })
            setMessageList({
                ...data,
                content: [{ user: ItemData?.user, text: ItemData?.issueDescription, createdAt: ItemData?.createdAt }, ...(data?.content || []).reverse()]
            })

        } catch (error) {

            console.log(error)

        } finally {
            setLoadingData(false)
        }

    }, [id, ItemData])

    useEffect(() => { handleGetData() }, [handleGetData])
    useEffect(() => { handleGetMessages() }, [handleGetMessages])

    return (
        <DashboardContent
            maxWidth={false}
            sx={{ display: 'flex', flex: '1 1 auto', flexDirection: 'column' }}
        >
            <Typography variant="h4" sx={{ mb: { xs: 2, md: 2 } }}>
                تیکت شماره {ItemData?.ticketId || ItemData?.id}
            </Typography>
            <Typography variant="h5" sx={{ mb: { xs: 3, md: 5 }, opacity: .8 }}>
                موضوع : {ItemData?.title}
            </Typography>


            <Layout
                sx={{
                    minHeight: 0,
                    flex: '1 1 0',
                    borderRadius: 2,
                    position: 'relative',
                    bgcolor: 'background.paper',
                    boxShadow: (theme) => theme.customShadows.card,
                }}
                slots={{
                    header: <ChatHeaderDetail
                        collapseNav={roomNav}
                        participants={[ItemData?.user]}
                        chatData={ItemData}
                    // loading={conversationLoading}
                    />,
                    // nav: (
                    //   <ChatNav
                    //     contacts={contacts}
                    //     conversations={conversations}
                    //     loading={conversationsLoading}
                    //     selectedConversationId={selectedConversationId}
                    //     collapseNav={conversationsNav}
                    //   />
                    // ),
                    main: (
                        <>
                            <ChatMessageList
                                messages={MessageList?.content ?? []}
                                participants={[]}
                            // loading={conversationLoading}
                            />


                            <ChatMessageInput
                                recipients={[]}
                                // onAddRecipients={handleAddRecipients}
                                selectedConversationId={id}
                                disabled={!id}
                                refetchChatMessage={handleGetMessages}
                            />
                        </>
                    ),
                    // details: selectedConversationId && (
                    //     <ChatRoom
                    //         collapseNav={roomNav}
                    //         participants={participants}
                    //         loading={conversationLoading}
                    //         messages={conversation?.messages ?? []}
                    //     />
                    // ),
                }}
            />
        </DashboardContent>
    )
}

export default ChatPage;