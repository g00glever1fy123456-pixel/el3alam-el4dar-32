import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { ActionResult, AdminAddMarketInput, AdminBroadcastInput, AdminCreateCompetitionInput, AdminDeleteChatMessageInput, AdminDeleteCompetitionInput, AdminDeletePlayerInput, AdminEndCompetitionInput, AdminGetCompetitionsParams, AdminGetMaintenanceParams, AdminGetPlayerChatParams, AdminGetPrivateChatsParams, AdminGiveMoneyInput, AdminLoginInput, AdminLoginResult, AdminMaintenanceInput, AdminPendingPlayerInput, AdminPlayerAction, AdminPlayerFull, AdminPrivateChatReply, AdminRemoveMarketInput, AdminSetPriceInput, AdminSetXpInput, BankInput, BankOpenInput, BankPasswordChangeInput, ChatMessage, ClaimMissionInput, Competition, CourtInput, CreateGangInput, GameEvent, Gang, GangDetail, GangInvite, GangInviteInput, GetPrivateChatParams, HackerBankHackInput, HackerBankHintInput, HackerSuperStealInput, HealthStatus, InvestInput, JoinInput, ListPendingPlayersParams, ListPlayersFullParams, LoanInput, LoginInput, MaintenanceStatus, MarketItem, PendingPlayer, Player, PlayerAction, PlayerMission, PrivateChatSummary, PrivateMessage, RegisterInput, RespondGangInviteInput, SendChatInput, StealInput, TradeInput, TransferInput, UpdateGangImageInput, UpdateProfileInput } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetMaintenanceUrl: () => string;
/**
 * @summary Get the current game maintenance state
 */
export declare const getMaintenance: (options?: RequestInit) => Promise<MaintenanceStatus>;
export declare const getGetMaintenanceQueryKey: () => readonly ["/api/maintenance"];
export declare const getGetMaintenanceQueryOptions: <TData = Awaited<ReturnType<typeof getMaintenance>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMaintenance>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMaintenance>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMaintenanceQueryResult = NonNullable<Awaited<ReturnType<typeof getMaintenance>>>;
export type GetMaintenanceQueryError = ErrorType<unknown>;
/**
 * @summary Get the current game maintenance state
 */
export declare function useGetMaintenance<TData = Awaited<ReturnType<typeof getMaintenance>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMaintenance>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getJoinGameUrl: () => string;
/**
 * @summary Join or create a player session (legacy)
 */
export declare const joinGame: (joinInput: JoinInput, options?: RequestInit) => Promise<Player>;
export declare const getJoinGameMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof joinGame>>, TError, {
        data: BodyType<JoinInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof joinGame>>, TError, {
    data: BodyType<JoinInput>;
}, TContext>;
export type JoinGameMutationResult = NonNullable<Awaited<ReturnType<typeof joinGame>>>;
export type JoinGameMutationBody = BodyType<JoinInput>;
export type JoinGameMutationError = ErrorType<unknown>;
/**
* @summary Join or create a player session (legacy)
*/
export declare const useJoinGame: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof joinGame>>, TError, {
        data: BodyType<JoinInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof joinGame>>, TError, {
    data: BodyType<JoinInput>;
}, TContext>;
export declare const getRegisterPlayerUrl: () => string;
/**
 * @summary Register a new player account with password
 */
export declare const registerPlayer: (registerInput: RegisterInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getRegisterPlayerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof registerPlayer>>, TError, {
        data: BodyType<RegisterInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof registerPlayer>>, TError, {
    data: BodyType<RegisterInput>;
}, TContext>;
export type RegisterPlayerMutationResult = NonNullable<Awaited<ReturnType<typeof registerPlayer>>>;
export type RegisterPlayerMutationBody = BodyType<RegisterInput>;
export type RegisterPlayerMutationError = ErrorType<unknown>;
/**
* @summary Register a new player account with password
*/
export declare const useRegisterPlayer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof registerPlayer>>, TError, {
        data: BodyType<RegisterInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof registerPlayer>>, TError, {
    data: BodyType<RegisterInput>;
}, TContext>;
export declare const getLoginPlayerUrl: () => string;
/**
 * @summary Login to an existing player account
 */
export declare const loginPlayer: (loginInput: LoginInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getLoginPlayerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof loginPlayer>>, TError, {
        data: BodyType<LoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof loginPlayer>>, TError, {
    data: BodyType<LoginInput>;
}, TContext>;
export type LoginPlayerMutationResult = NonNullable<Awaited<ReturnType<typeof loginPlayer>>>;
export type LoginPlayerMutationBody = BodyType<LoginInput>;
export type LoginPlayerMutationError = ErrorType<unknown>;
/**
* @summary Login to an existing player account
*/
export declare const useLoginPlayer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof loginPlayer>>, TError, {
        data: BodyType<LoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof loginPlayer>>, TError, {
    data: BodyType<LoginInput>;
}, TContext>;
export declare const getGetPlayerUrl: (playerId: number) => string;
/**
 * @summary Get player info
 */
export declare const getPlayer: (playerId: number, options?: RequestInit) => Promise<Player>;
export declare const getGetPlayerQueryKey: (playerId: number) => readonly [`/api/players/${number}`];
export declare const getGetPlayerQueryOptions: <TData = Awaited<ReturnType<typeof getPlayer>>, TError = ErrorType<unknown>>(playerId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPlayer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getPlayer>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetPlayerQueryResult = NonNullable<Awaited<ReturnType<typeof getPlayer>>>;
export type GetPlayerQueryError = ErrorType<unknown>;
/**
 * @summary Get player info
 */
export declare function useGetPlayer<TData = Awaited<ReturnType<typeof getPlayer>>, TError = ErrorType<unknown>>(playerId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPlayer>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListPlayersUrl: () => string;
/**
 * @summary List all players (leaderboard)
 */
export declare const listPlayers: (options?: RequestInit) => Promise<Player[]>;
export declare const getListPlayersQueryKey: () => readonly ["/api/players"];
export declare const getListPlayersQueryOptions: <TData = Awaited<ReturnType<typeof listPlayers>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPlayers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPlayers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPlayersQueryResult = NonNullable<Awaited<ReturnType<typeof listPlayers>>>;
export type ListPlayersQueryError = ErrorType<unknown>;
/**
 * @summary List all players (leaderboard)
 */
export declare function useListPlayers<TData = Awaited<ReturnType<typeof listPlayers>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPlayers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getStealFromPlayerUrl: () => string;
/**
 * @summary Steal from another player
 */
export declare const stealFromPlayer: (stealInput: StealInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getStealFromPlayerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof stealFromPlayer>>, TError, {
        data: BodyType<StealInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof stealFromPlayer>>, TError, {
    data: BodyType<StealInput>;
}, TContext>;
export type StealFromPlayerMutationResult = NonNullable<Awaited<ReturnType<typeof stealFromPlayer>>>;
export type StealFromPlayerMutationBody = BodyType<StealInput>;
export type StealFromPlayerMutationError = ErrorType<unknown>;
/**
* @summary Steal from another player
*/
export declare const useStealFromPlayer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof stealFromPlayer>>, TError, {
        data: BodyType<StealInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof stealFromPlayer>>, TError, {
    data: BodyType<StealInput>;
}, TContext>;
export declare const getFileCourtUrl: () => string;
/**
 * @summary File a court case against a suspect
 */
export declare const fileCourt: (courtInput: CourtInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getFileCourtMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof fileCourt>>, TError, {
        data: BodyType<CourtInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof fileCourt>>, TError, {
    data: BodyType<CourtInput>;
}, TContext>;
export type FileCourtMutationResult = NonNullable<Awaited<ReturnType<typeof fileCourt>>>;
export type FileCourtMutationBody = BodyType<CourtInput>;
export type FileCourtMutationError = ErrorType<unknown>;
/**
* @summary File a court case against a suspect
*/
export declare const useFileCourt: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof fileCourt>>, TError, {
        data: BodyType<CourtInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof fileCourt>>, TError, {
    data: BodyType<CourtInput>;
}, TContext>;
export declare const getBankOpenUrl: () => string;
/**
 * @summary Open a bank account (one-time fee)
 */
export declare const bankOpen: (bankOpenInput: BankOpenInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getBankOpenMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankOpen>>, TError, {
        data: BodyType<BankOpenInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof bankOpen>>, TError, {
    data: BodyType<BankOpenInput>;
}, TContext>;
export type BankOpenMutationResult = NonNullable<Awaited<ReturnType<typeof bankOpen>>>;
export type BankOpenMutationBody = BodyType<BankOpenInput>;
export type BankOpenMutationError = ErrorType<unknown>;
/**
* @summary Open a bank account (one-time fee)
*/
export declare const useBankOpen: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankOpen>>, TError, {
        data: BodyType<BankOpenInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof bankOpen>>, TError, {
    data: BodyType<BankOpenInput>;
}, TContext>;
export declare const getBankDepositUrl: () => string;
/**
 * @summary Deposit money to bank
 */
export declare const bankDeposit: (bankInput: BankInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getBankDepositMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankDeposit>>, TError, {
        data: BodyType<BankInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof bankDeposit>>, TError, {
    data: BodyType<BankInput>;
}, TContext>;
export type BankDepositMutationResult = NonNullable<Awaited<ReturnType<typeof bankDeposit>>>;
export type BankDepositMutationBody = BodyType<BankInput>;
export type BankDepositMutationError = ErrorType<unknown>;
/**
* @summary Deposit money to bank
*/
export declare const useBankDeposit: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankDeposit>>, TError, {
        data: BodyType<BankInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof bankDeposit>>, TError, {
    data: BodyType<BankInput>;
}, TContext>;
export declare const getBankWithdrawUrl: () => string;
/**
 * @summary Withdraw money from bank
 */
export declare const bankWithdraw: (bankInput: BankInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getBankWithdrawMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankWithdraw>>, TError, {
        data: BodyType<BankInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof bankWithdraw>>, TError, {
    data: BodyType<BankInput>;
}, TContext>;
export type BankWithdrawMutationResult = NonNullable<Awaited<ReturnType<typeof bankWithdraw>>>;
export type BankWithdrawMutationBody = BodyType<BankInput>;
export type BankWithdrawMutationError = ErrorType<unknown>;
/**
* @summary Withdraw money from bank
*/
export declare const useBankWithdraw: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankWithdraw>>, TError, {
        data: BodyType<BankInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof bankWithdraw>>, TError, {
    data: BodyType<BankInput>;
}, TContext>;
export declare const getTradeUrl: () => string;
/**
 * @summary Trade (investment gamble)
 */
export declare const trade: (tradeInput: TradeInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getTradeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof trade>>, TError, {
        data: BodyType<TradeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof trade>>, TError, {
    data: BodyType<TradeInput>;
}, TContext>;
export type TradeMutationResult = NonNullable<Awaited<ReturnType<typeof trade>>>;
export type TradeMutationBody = BodyType<TradeInput>;
export type TradeMutationError = ErrorType<unknown>;
/**
* @summary Trade (investment gamble)
*/
export declare const useTrade: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof trade>>, TError, {
        data: BodyType<TradeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof trade>>, TError, {
    data: BodyType<TradeInput>;
}, TContext>;
export declare const getBuyInvestmentUrl: () => string;
/**
 * @summary Buy an investment asset
 */
export declare const buyInvestment: (investInput: InvestInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getBuyInvestmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof buyInvestment>>, TError, {
        data: BodyType<InvestInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof buyInvestment>>, TError, {
    data: BodyType<InvestInput>;
}, TContext>;
export type BuyInvestmentMutationResult = NonNullable<Awaited<ReturnType<typeof buyInvestment>>>;
export type BuyInvestmentMutationBody = BodyType<InvestInput>;
export type BuyInvestmentMutationError = ErrorType<unknown>;
/**
* @summary Buy an investment asset
*/
export declare const useBuyInvestment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof buyInvestment>>, TError, {
        data: BodyType<InvestInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof buyInvestment>>, TError, {
    data: BodyType<InvestInput>;
}, TContext>;
export declare const getSellInvestmentUrl: () => string;
/**
 * @summary Sell an investment asset
 */
export declare const sellInvestment: (investInput: InvestInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getSellInvestmentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sellInvestment>>, TError, {
        data: BodyType<InvestInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof sellInvestment>>, TError, {
    data: BodyType<InvestInput>;
}, TContext>;
export type SellInvestmentMutationResult = NonNullable<Awaited<ReturnType<typeof sellInvestment>>>;
export type SellInvestmentMutationBody = BodyType<InvestInput>;
export type SellInvestmentMutationError = ErrorType<unknown>;
/**
* @summary Sell an investment asset
*/
export declare const useSellInvestment: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sellInvestment>>, TError, {
        data: BodyType<InvestInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof sellInvestment>>, TError, {
    data: BodyType<InvestInput>;
}, TContext>;
export declare const getBuyHackerUrl: () => string;
/**
 * @summary Buy hacker upgrade (3 steals/day)
 */
export declare const buyHacker: (playerAction: PlayerAction, options?: RequestInit) => Promise<ActionResult>;
export declare const getBuyHackerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof buyHacker>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof buyHacker>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export type BuyHackerMutationResult = NonNullable<Awaited<ReturnType<typeof buyHacker>>>;
export type BuyHackerMutationBody = BodyType<PlayerAction>;
export type BuyHackerMutationError = ErrorType<unknown>;
/**
* @summary Buy hacker upgrade (3 steals/day)
*/
export declare const useBuyHacker: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof buyHacker>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof buyHacker>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export declare const getBuyProtectionUrl: () => string;
/**
 * @summary Buy protection for 7 days
 */
export declare const buyProtection: (playerAction: PlayerAction, options?: RequestInit) => Promise<ActionResult>;
export declare const getBuyProtectionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof buyProtection>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof buyProtection>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export type BuyProtectionMutationResult = NonNullable<Awaited<ReturnType<typeof buyProtection>>>;
export type BuyProtectionMutationBody = BodyType<PlayerAction>;
export type BuyProtectionMutationError = ErrorType<unknown>;
/**
* @summary Buy protection for 7 days
*/
export declare const useBuyProtection: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof buyProtection>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof buyProtection>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export declare const getHackerSuperStealUrl: () => string;
/**
 * @summary Hacker super steal (25% of target cash)
 */
export declare const hackerSuperSteal: (hackerSuperStealInput: HackerSuperStealInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getHackerSuperStealMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof hackerSuperSteal>>, TError, {
        data: BodyType<HackerSuperStealInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof hackerSuperSteal>>, TError, {
    data: BodyType<HackerSuperStealInput>;
}, TContext>;
export type HackerSuperStealMutationResult = NonNullable<Awaited<ReturnType<typeof hackerSuperSteal>>>;
export type HackerSuperStealMutationBody = BodyType<HackerSuperStealInput>;
export type HackerSuperStealMutationError = ErrorType<unknown>;
/**
* @summary Hacker super steal (25% of target cash)
*/
export declare const useHackerSuperSteal: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof hackerSuperSteal>>, TError, {
        data: BodyType<HackerSuperStealInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof hackerSuperSteal>>, TError, {
    data: BodyType<HackerSuperStealInput>;
}, TContext>;
export declare const getHackerBankHintUrl: () => string;
/**
 * @summary Get AI hint for target bank password
 */
export declare const hackerBankHint: (hackerBankHintInput: HackerBankHintInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getHackerBankHintMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof hackerBankHint>>, TError, {
        data: BodyType<HackerBankHintInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof hackerBankHint>>, TError, {
    data: BodyType<HackerBankHintInput>;
}, TContext>;
export type HackerBankHintMutationResult = NonNullable<Awaited<ReturnType<typeof hackerBankHint>>>;
export type HackerBankHintMutationBody = BodyType<HackerBankHintInput>;
export type HackerBankHintMutationError = ErrorType<unknown>;
/**
* @summary Get AI hint for target bank password
*/
export declare const useHackerBankHint: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof hackerBankHint>>, TError, {
        data: BodyType<HackerBankHintInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof hackerBankHint>>, TError, {
    data: BodyType<HackerBankHintInput>;
}, TContext>;
export declare const getHackerBankHackUrl: () => string;
/**
 * @summary Hack bank by guessing password
 */
export declare const hackerBankHack: (hackerBankHackInput: HackerBankHackInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getHackerBankHackMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof hackerBankHack>>, TError, {
        data: BodyType<HackerBankHackInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof hackerBankHack>>, TError, {
    data: BodyType<HackerBankHackInput>;
}, TContext>;
export type HackerBankHackMutationResult = NonNullable<Awaited<ReturnType<typeof hackerBankHack>>>;
export type HackerBankHackMutationBody = BodyType<HackerBankHackInput>;
export type HackerBankHackMutationError = ErrorType<unknown>;
/**
* @summary Hack bank by guessing password
*/
export declare const useHackerBankHack: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof hackerBankHack>>, TError, {
        data: BodyType<HackerBankHackInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof hackerBankHack>>, TError, {
    data: BodyType<HackerBankHackInput>;
}, TContext>;
export declare const getGetChatMessagesUrl: () => string;
/**
 * @summary Get recent chat messages
 */
export declare const getChatMessages: (options?: RequestInit) => Promise<ChatMessage[]>;
export declare const getGetChatMessagesQueryKey: () => readonly ["/api/game/chat"];
export declare const getGetChatMessagesQueryOptions: <TData = Awaited<ReturnType<typeof getChatMessages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getChatMessages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getChatMessages>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetChatMessagesQueryResult = NonNullable<Awaited<ReturnType<typeof getChatMessages>>>;
export type GetChatMessagesQueryError = ErrorType<unknown>;
/**
 * @summary Get recent chat messages
 */
export declare function useGetChatMessages<TData = Awaited<ReturnType<typeof getChatMessages>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getChatMessages>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSendChatMessageUrl: () => string;
/**
 * @summary Send a chat message
 */
export declare const sendChatMessage: (sendChatInput: SendChatInput, options?: RequestInit) => Promise<ChatMessage>;
export declare const getSendChatMessageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
        data: BodyType<SendChatInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
    data: BodyType<SendChatInput>;
}, TContext>;
export type SendChatMessageMutationResult = NonNullable<Awaited<ReturnType<typeof sendChatMessage>>>;
export type SendChatMessageMutationBody = BodyType<SendChatInput>;
export type SendChatMessageMutationError = ErrorType<unknown>;
/**
* @summary Send a chat message
*/
export declare const useSendChatMessage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
        data: BodyType<SendChatInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof sendChatMessage>>, TError, {
    data: BodyType<SendChatInput>;
}, TContext>;
export declare const getAdminGetMaintenanceUrl: (params: AdminGetMaintenanceParams) => string;
/**
 * @summary Get maintenance state for the admin dashboard
 */
export declare const adminGetMaintenance: (params: AdminGetMaintenanceParams, options?: RequestInit) => Promise<MaintenanceStatus>;
export declare const getAdminGetMaintenanceQueryKey: (params?: AdminGetMaintenanceParams) => readonly ["/api/admin/maintenance", ...AdminGetMaintenanceParams[]];
export declare const getAdminGetMaintenanceQueryOptions: <TData = Awaited<ReturnType<typeof adminGetMaintenance>>, TError = ErrorType<unknown>>(params: AdminGetMaintenanceParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetMaintenance>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminGetMaintenance>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminGetMaintenanceQueryResult = NonNullable<Awaited<ReturnType<typeof adminGetMaintenance>>>;
export type AdminGetMaintenanceQueryError = ErrorType<unknown>;
/**
 * @summary Get maintenance state for the admin dashboard
 */
export declare function useAdminGetMaintenance<TData = Awaited<ReturnType<typeof adminGetMaintenance>>, TError = ErrorType<unknown>>(params: AdminGetMaintenanceParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetMaintenance>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAdminSetMaintenanceUrl: () => string;
/**
 * @summary Pause or resume the game
 */
export declare const adminSetMaintenance: (adminMaintenanceInput: AdminMaintenanceInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminSetMaintenanceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminSetMaintenance>>, TError, {
        data: BodyType<AdminMaintenanceInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminSetMaintenance>>, TError, {
    data: BodyType<AdminMaintenanceInput>;
}, TContext>;
export type AdminSetMaintenanceMutationResult = NonNullable<Awaited<ReturnType<typeof adminSetMaintenance>>>;
export type AdminSetMaintenanceMutationBody = BodyType<AdminMaintenanceInput>;
export type AdminSetMaintenanceMutationError = ErrorType<unknown>;
/**
* @summary Pause or resume the game
*/
export declare const useAdminSetMaintenance: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminSetMaintenance>>, TError, {
        data: BodyType<AdminMaintenanceInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminSetMaintenance>>, TError, {
    data: BodyType<AdminMaintenanceInput>;
}, TContext>;
export declare const getAdminLoginUrl: () => string;
/**
 * @summary Verify admin code and get admin session
 */
export declare const adminLogin: (adminLoginInput: AdminLoginInput, options?: RequestInit) => Promise<AdminLoginResult>;
export declare const getAdminLoginMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, {
        data: BodyType<AdminLoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, {
    data: BodyType<AdminLoginInput>;
}, TContext>;
export type AdminLoginMutationResult = NonNullable<Awaited<ReturnType<typeof adminLogin>>>;
export type AdminLoginMutationBody = BodyType<AdminLoginInput>;
export type AdminLoginMutationError = ErrorType<unknown>;
/**
* @summary Verify admin code and get admin session
*/
export declare const useAdminLogin: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, {
        data: BodyType<AdminLoginInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminLogin>>, TError, {
    data: BodyType<AdminLoginInput>;
}, TContext>;
export declare const getAdminGiveMoneyUrl: () => string;
/**
 * @summary Give money to a player
 */
export declare const adminGiveMoney: (adminGiveMoneyInput: AdminGiveMoneyInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminGiveMoneyMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminGiveMoney>>, TError, {
        data: BodyType<AdminGiveMoneyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminGiveMoney>>, TError, {
    data: BodyType<AdminGiveMoneyInput>;
}, TContext>;
export type AdminGiveMoneyMutationResult = NonNullable<Awaited<ReturnType<typeof adminGiveMoney>>>;
export type AdminGiveMoneyMutationBody = BodyType<AdminGiveMoneyInput>;
export type AdminGiveMoneyMutationError = ErrorType<unknown>;
/**
* @summary Give money to a player
*/
export declare const useAdminGiveMoney: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminGiveMoney>>, TError, {
        data: BodyType<AdminGiveMoneyInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminGiveMoney>>, TError, {
    data: BodyType<AdminGiveMoneyInput>;
}, TContext>;
export declare const getAdminAddMarketItemUrl: () => string;
/**
 * @summary Add a new item to the market
 */
export declare const adminAddMarketItem: (adminAddMarketInput: AdminAddMarketInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminAddMarketItemMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminAddMarketItem>>, TError, {
        data: BodyType<AdminAddMarketInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminAddMarketItem>>, TError, {
    data: BodyType<AdminAddMarketInput>;
}, TContext>;
export type AdminAddMarketItemMutationResult = NonNullable<Awaited<ReturnType<typeof adminAddMarketItem>>>;
export type AdminAddMarketItemMutationBody = BodyType<AdminAddMarketInput>;
export type AdminAddMarketItemMutationError = ErrorType<unknown>;
/**
* @summary Add a new item to the market
*/
export declare const useAdminAddMarketItem: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminAddMarketItem>>, TError, {
        data: BodyType<AdminAddMarketInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminAddMarketItem>>, TError, {
    data: BodyType<AdminAddMarketInput>;
}, TContext>;
export declare const getAdminRemoveMarketItemUrl: () => string;
/**
 * @summary Remove an item from the market
 */
export declare const adminRemoveMarketItem: (adminRemoveMarketInput: AdminRemoveMarketInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminRemoveMarketItemMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminRemoveMarketItem>>, TError, {
        data: BodyType<AdminRemoveMarketInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminRemoveMarketItem>>, TError, {
    data: BodyType<AdminRemoveMarketInput>;
}, TContext>;
export type AdminRemoveMarketItemMutationResult = NonNullable<Awaited<ReturnType<typeof adminRemoveMarketItem>>>;
export type AdminRemoveMarketItemMutationBody = BodyType<AdminRemoveMarketInput>;
export type AdminRemoveMarketItemMutationError = ErrorType<unknown>;
/**
* @summary Remove an item from the market
*/
export declare const useAdminRemoveMarketItem: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminRemoveMarketItem>>, TError, {
        data: BodyType<AdminRemoveMarketInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminRemoveMarketItem>>, TError, {
    data: BodyType<AdminRemoveMarketInput>;
}, TContext>;
export declare const getAdminSetPriceUrl: () => string;
/**
 * @summary Set market price for an asset
 */
export declare const adminSetPrice: (adminSetPriceInput: AdminSetPriceInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminSetPriceMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminSetPrice>>, TError, {
        data: BodyType<AdminSetPriceInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminSetPrice>>, TError, {
    data: BodyType<AdminSetPriceInput>;
}, TContext>;
export type AdminSetPriceMutationResult = NonNullable<Awaited<ReturnType<typeof adminSetPrice>>>;
export type AdminSetPriceMutationBody = BodyType<AdminSetPriceInput>;
export type AdminSetPriceMutationError = ErrorType<unknown>;
/**
* @summary Set market price for an asset
*/
export declare const useAdminSetPrice: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminSetPrice>>, TError, {
        data: BodyType<AdminSetPriceInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminSetPrice>>, TError, {
    data: BodyType<AdminSetPriceInput>;
}, TContext>;
export declare const getAdminResetPlayerUrl: () => string;
/**
 * @summary Reset a player's stats
 */
export declare const adminResetPlayer: (adminPlayerAction: AdminPlayerAction, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminResetPlayerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminResetPlayer>>, TError, {
        data: BodyType<AdminPlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminResetPlayer>>, TError, {
    data: BodyType<AdminPlayerAction>;
}, TContext>;
export type AdminResetPlayerMutationResult = NonNullable<Awaited<ReturnType<typeof adminResetPlayer>>>;
export type AdminResetPlayerMutationBody = BodyType<AdminPlayerAction>;
export type AdminResetPlayerMutationError = ErrorType<unknown>;
/**
* @summary Reset a player's stats
*/
export declare const useAdminResetPlayer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminResetPlayer>>, TError, {
        data: BodyType<AdminPlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminResetPlayer>>, TError, {
    data: BodyType<AdminPlayerAction>;
}, TContext>;
export declare const getAdminSetXpUrl: () => string;
/**
 * @summary Set a player's XP
 */
export declare const adminSetXp: (adminSetXpInput: AdminSetXpInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminSetXpMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminSetXp>>, TError, {
        data: BodyType<AdminSetXpInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminSetXp>>, TError, {
    data: BodyType<AdminSetXpInput>;
}, TContext>;
export type AdminSetXpMutationResult = NonNullable<Awaited<ReturnType<typeof adminSetXp>>>;
export type AdminSetXpMutationBody = BodyType<AdminSetXpInput>;
export type AdminSetXpMutationError = ErrorType<unknown>;
/**
* @summary Set a player's XP
*/
export declare const useAdminSetXp: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminSetXp>>, TError, {
        data: BodyType<AdminSetXpInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminSetXp>>, TError, {
    data: BodyType<AdminSetXpInput>;
}, TContext>;
export declare const getGetPrivateChatUrl: (params: GetPrivateChatParams) => string;
/**
 * @summary Get player's private chat with admin
 */
export declare const getPrivateChat: (params: GetPrivateChatParams, options?: RequestInit) => Promise<PrivateMessage[]>;
export declare const getGetPrivateChatQueryKey: (params?: GetPrivateChatParams) => readonly ["/api/game/private-chat", ...GetPrivateChatParams[]];
export declare const getGetPrivateChatQueryOptions: <TData = Awaited<ReturnType<typeof getPrivateChat>>, TError = ErrorType<unknown>>(params: GetPrivateChatParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPrivateChat>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getPrivateChat>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetPrivateChatQueryResult = NonNullable<Awaited<ReturnType<typeof getPrivateChat>>>;
export type GetPrivateChatQueryError = ErrorType<unknown>;
/**
 * @summary Get player's private chat with admin
 */
export declare function useGetPrivateChat<TData = Awaited<ReturnType<typeof getPrivateChat>>, TError = ErrorType<unknown>>(params: GetPrivateChatParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPrivateChat>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSendPrivateChatMessageUrl: () => string;
/**
 * @summary Player sends message to admin
 */
export declare const sendPrivateChatMessage: (sendChatInput: SendChatInput, options?: RequestInit) => Promise<PrivateMessage>;
export declare const getSendPrivateChatMessageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendPrivateChatMessage>>, TError, {
        data: BodyType<SendChatInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof sendPrivateChatMessage>>, TError, {
    data: BodyType<SendChatInput>;
}, TContext>;
export type SendPrivateChatMessageMutationResult = NonNullable<Awaited<ReturnType<typeof sendPrivateChatMessage>>>;
export type SendPrivateChatMessageMutationBody = BodyType<SendChatInput>;
export type SendPrivateChatMessageMutationError = ErrorType<unknown>;
/**
* @summary Player sends message to admin
*/
export declare const useSendPrivateChatMessage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendPrivateChatMessage>>, TError, {
        data: BodyType<SendChatInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof sendPrivateChatMessage>>, TError, {
    data: BodyType<SendChatInput>;
}, TContext>;
export declare const getGetCompetitionsUrl: () => string;
/**
 * @summary Get all competitions
 */
export declare const getCompetitions: (options?: RequestInit) => Promise<Competition[]>;
export declare const getGetCompetitionsQueryKey: () => readonly ["/api/game/competitions"];
export declare const getGetCompetitionsQueryOptions: <TData = Awaited<ReturnType<typeof getCompetitions>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCompetitions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCompetitions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCompetitionsQueryResult = NonNullable<Awaited<ReturnType<typeof getCompetitions>>>;
export type GetCompetitionsQueryError = ErrorType<unknown>;
/**
 * @summary Get all competitions
 */
export declare function useGetCompetitions<TData = Awaited<ReturnType<typeof getCompetitions>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCompetitions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAdminGetPrivateChatsUrl: (params: AdminGetPrivateChatsParams) => string;
/**
 * @summary Admin gets all private conversations (list of players)
 */
export declare const adminGetPrivateChats: (params: AdminGetPrivateChatsParams, options?: RequestInit) => Promise<PrivateChatSummary[]>;
export declare const getAdminGetPrivateChatsQueryKey: (params?: AdminGetPrivateChatsParams) => readonly ["/api/admin/private-chats", ...AdminGetPrivateChatsParams[]];
export declare const getAdminGetPrivateChatsQueryOptions: <TData = Awaited<ReturnType<typeof adminGetPrivateChats>>, TError = ErrorType<unknown>>(params: AdminGetPrivateChatsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetPrivateChats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminGetPrivateChats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminGetPrivateChatsQueryResult = NonNullable<Awaited<ReturnType<typeof adminGetPrivateChats>>>;
export type AdminGetPrivateChatsQueryError = ErrorType<unknown>;
/**
 * @summary Admin gets all private conversations (list of players)
 */
export declare function useAdminGetPrivateChats<TData = Awaited<ReturnType<typeof adminGetPrivateChats>>, TError = ErrorType<unknown>>(params: AdminGetPrivateChatsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetPrivateChats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAdminGetPlayerChatUrl: (params: AdminGetPlayerChatParams) => string;
/**
 * @summary Admin reads one player's private messages
 */
export declare const adminGetPlayerChat: (params: AdminGetPlayerChatParams, options?: RequestInit) => Promise<PrivateMessage[]>;
export declare const getAdminGetPlayerChatQueryKey: (params?: AdminGetPlayerChatParams) => readonly ["/api/admin/private-chats/conversation", ...AdminGetPlayerChatParams[]];
export declare const getAdminGetPlayerChatQueryOptions: <TData = Awaited<ReturnType<typeof adminGetPlayerChat>>, TError = ErrorType<unknown>>(params: AdminGetPlayerChatParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetPlayerChat>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminGetPlayerChat>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminGetPlayerChatQueryResult = NonNullable<Awaited<ReturnType<typeof adminGetPlayerChat>>>;
export type AdminGetPlayerChatQueryError = ErrorType<unknown>;
/**
 * @summary Admin reads one player's private messages
 */
export declare function useAdminGetPlayerChat<TData = Awaited<ReturnType<typeof adminGetPlayerChat>>, TError = ErrorType<unknown>>(params: AdminGetPlayerChatParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetPlayerChat>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAdminReplyPrivateChatUrl: () => string;
/**
 * @summary Admin replies to a player's private message
 */
export declare const adminReplyPrivateChat: (adminPrivateChatReply: AdminPrivateChatReply, options?: RequestInit) => Promise<PrivateMessage>;
export declare const getAdminReplyPrivateChatMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminReplyPrivateChat>>, TError, {
        data: BodyType<AdminPrivateChatReply>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminReplyPrivateChat>>, TError, {
    data: BodyType<AdminPrivateChatReply>;
}, TContext>;
export type AdminReplyPrivateChatMutationResult = NonNullable<Awaited<ReturnType<typeof adminReplyPrivateChat>>>;
export type AdminReplyPrivateChatMutationBody = BodyType<AdminPrivateChatReply>;
export type AdminReplyPrivateChatMutationError = ErrorType<unknown>;
/**
* @summary Admin replies to a player's private message
*/
export declare const useAdminReplyPrivateChat: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminReplyPrivateChat>>, TError, {
        data: BodyType<AdminPrivateChatReply>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminReplyPrivateChat>>, TError, {
    data: BodyType<AdminPrivateChatReply>;
}, TContext>;
export declare const getAdminBroadcastUrl: () => string;
/**
 * @summary Admin sends a message to the general chat
 */
export declare const adminBroadcast: (adminBroadcastInput: AdminBroadcastInput, options?: RequestInit) => Promise<ChatMessage>;
export declare const getAdminBroadcastMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminBroadcast>>, TError, {
        data: BodyType<AdminBroadcastInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminBroadcast>>, TError, {
    data: BodyType<AdminBroadcastInput>;
}, TContext>;
export type AdminBroadcastMutationResult = NonNullable<Awaited<ReturnType<typeof adminBroadcast>>>;
export type AdminBroadcastMutationBody = BodyType<AdminBroadcastInput>;
export type AdminBroadcastMutationError = ErrorType<unknown>;
/**
* @summary Admin sends a message to the general chat
*/
export declare const useAdminBroadcast: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminBroadcast>>, TError, {
        data: BodyType<AdminBroadcastInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminBroadcast>>, TError, {
    data: BodyType<AdminBroadcastInput>;
}, TContext>;
export declare const getAdminCreateCompetitionUrl: () => string;
/**
 * @summary Admin creates a competition
 */
export declare const adminCreateCompetition: (adminCreateCompetitionInput: AdminCreateCompetitionInput, options?: RequestInit) => Promise<Competition>;
export declare const getAdminCreateCompetitionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateCompetition>>, TError, {
        data: BodyType<AdminCreateCompetitionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminCreateCompetition>>, TError, {
    data: BodyType<AdminCreateCompetitionInput>;
}, TContext>;
export type AdminCreateCompetitionMutationResult = NonNullable<Awaited<ReturnType<typeof adminCreateCompetition>>>;
export type AdminCreateCompetitionMutationBody = BodyType<AdminCreateCompetitionInput>;
export type AdminCreateCompetitionMutationError = ErrorType<unknown>;
/**
* @summary Admin creates a competition
*/
export declare const useAdminCreateCompetition: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminCreateCompetition>>, TError, {
        data: BodyType<AdminCreateCompetitionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminCreateCompetition>>, TError, {
    data: BodyType<AdminCreateCompetitionInput>;
}, TContext>;
export declare const getAdminGetCompetitionsUrl: (params: AdminGetCompetitionsParams) => string;
/**
 * @summary Admin gets all competitions
 */
export declare const adminGetCompetitions: (params: AdminGetCompetitionsParams, options?: RequestInit) => Promise<Competition[]>;
export declare const getAdminGetCompetitionsQueryKey: (params?: AdminGetCompetitionsParams) => readonly ["/api/admin/competitions", ...AdminGetCompetitionsParams[]];
export declare const getAdminGetCompetitionsQueryOptions: <TData = Awaited<ReturnType<typeof adminGetCompetitions>>, TError = ErrorType<unknown>>(params: AdminGetCompetitionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetCompetitions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof adminGetCompetitions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type AdminGetCompetitionsQueryResult = NonNullable<Awaited<ReturnType<typeof adminGetCompetitions>>>;
export type AdminGetCompetitionsQueryError = ErrorType<unknown>;
/**
 * @summary Admin gets all competitions
 */
export declare function useAdminGetCompetitions<TData = Awaited<ReturnType<typeof adminGetCompetitions>>, TError = ErrorType<unknown>>(params: AdminGetCompetitionsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof adminGetCompetitions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getAdminEndCompetitionUrl: () => string;
/**
 * @summary Admin ends a competition and picks a winner
 */
export declare const adminEndCompetition: (adminEndCompetitionInput: AdminEndCompetitionInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminEndCompetitionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminEndCompetition>>, TError, {
        data: BodyType<AdminEndCompetitionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminEndCompetition>>, TError, {
    data: BodyType<AdminEndCompetitionInput>;
}, TContext>;
export type AdminEndCompetitionMutationResult = NonNullable<Awaited<ReturnType<typeof adminEndCompetition>>>;
export type AdminEndCompetitionMutationBody = BodyType<AdminEndCompetitionInput>;
export type AdminEndCompetitionMutationError = ErrorType<unknown>;
/**
* @summary Admin ends a competition and picks a winner
*/
export declare const useAdminEndCompetition: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminEndCompetition>>, TError, {
        data: BodyType<AdminEndCompetitionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminEndCompetition>>, TError, {
    data: BodyType<AdminEndCompetitionInput>;
}, TContext>;
export declare const getAdminDeleteCompetitionUrl: () => string;
/**
 * @summary Admin deletes/cancels a competition
 */
export declare const adminDeleteCompetition: (adminDeleteCompetitionInput: AdminDeleteCompetitionInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminDeleteCompetitionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteCompetition>>, TError, {
        data: BodyType<AdminDeleteCompetitionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeleteCompetition>>, TError, {
    data: BodyType<AdminDeleteCompetitionInput>;
}, TContext>;
export type AdminDeleteCompetitionMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeleteCompetition>>>;
export type AdminDeleteCompetitionMutationBody = BodyType<AdminDeleteCompetitionInput>;
export type AdminDeleteCompetitionMutationError = ErrorType<unknown>;
/**
* @summary Admin deletes/cancels a competition
*/
export declare const useAdminDeleteCompetition: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteCompetition>>, TError, {
        data: BodyType<AdminDeleteCompetitionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeleteCompetition>>, TError, {
    data: BodyType<AdminDeleteCompetitionInput>;
}, TContext>;
export declare const getAdminDeletePlayerUrl: () => string;
/**
 * @summary Admin fully deletes a player account
 */
export declare const adminDeletePlayer: (adminDeletePlayerInput: AdminDeletePlayerInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminDeletePlayerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeletePlayer>>, TError, {
        data: BodyType<AdminDeletePlayerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeletePlayer>>, TError, {
    data: BodyType<AdminDeletePlayerInput>;
}, TContext>;
export type AdminDeletePlayerMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeletePlayer>>>;
export type AdminDeletePlayerMutationBody = BodyType<AdminDeletePlayerInput>;
export type AdminDeletePlayerMutationError = ErrorType<unknown>;
/**
* @summary Admin fully deletes a player account
*/
export declare const useAdminDeletePlayer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeletePlayer>>, TError, {
        data: BodyType<AdminDeletePlayerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeletePlayer>>, TError, {
    data: BodyType<AdminDeletePlayerInput>;
}, TContext>;
export declare const getAdminDeleteChatMessageUrl: () => string;
/**
 * @summary Admin deletes a chat message
 */
export declare const adminDeleteChatMessage: (adminDeleteChatMessageInput: AdminDeleteChatMessageInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getAdminDeleteChatMessageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteChatMessage>>, TError, {
        data: BodyType<AdminDeleteChatMessageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof adminDeleteChatMessage>>, TError, {
    data: BodyType<AdminDeleteChatMessageInput>;
}, TContext>;
export type AdminDeleteChatMessageMutationResult = NonNullable<Awaited<ReturnType<typeof adminDeleteChatMessage>>>;
export type AdminDeleteChatMessageMutationBody = BodyType<AdminDeleteChatMessageInput>;
export type AdminDeleteChatMessageMutationError = ErrorType<unknown>;
/**
* @summary Admin deletes a chat message
*/
export declare const useAdminDeleteChatMessage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminDeleteChatMessage>>, TError, {
        data: BodyType<AdminDeleteChatMessageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof adminDeleteChatMessage>>, TError, {
    data: BodyType<AdminDeleteChatMessageInput>;
}, TContext>;
export declare const getClaimSalaryUrl: () => string;
/**
 * @summary Claim daily salary
 */
export declare const claimSalary: (playerAction: PlayerAction, options?: RequestInit) => Promise<ActionResult>;
export declare const getClaimSalaryMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof claimSalary>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof claimSalary>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export type ClaimSalaryMutationResult = NonNullable<Awaited<ReturnType<typeof claimSalary>>>;
export type ClaimSalaryMutationBody = BodyType<PlayerAction>;
export type ClaimSalaryMutationError = ErrorType<unknown>;
/**
* @summary Claim daily salary
*/
export declare const useClaimSalary: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof claimSalary>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof claimSalary>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export declare const getGetMarketUrl: () => string;
/**
 * @summary Get current market prices for all investments
 */
export declare const getMarket: (options?: RequestInit) => Promise<MarketItem[]>;
export declare const getGetMarketQueryKey: () => readonly ["/api/game/market"];
export declare const getGetMarketQueryOptions: <TData = Awaited<ReturnType<typeof getMarket>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMarket>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getMarket>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetMarketQueryResult = NonNullable<Awaited<ReturnType<typeof getMarket>>>;
export type GetMarketQueryError = ErrorType<unknown>;
/**
 * @summary Get current market prices for all investments
 */
export declare function useGetMarket<TData = Awaited<ReturnType<typeof getMarket>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getMarket>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetRecentEventsUrl: () => string;
/**
 * @summary Get recent game events / activity feed
 */
export declare const getRecentEvents: (options?: RequestInit) => Promise<GameEvent[]>;
export declare const getGetRecentEventsQueryKey: () => readonly ["/api/game/events"];
export declare const getGetRecentEventsQueryOptions: <TData = Awaited<ReturnType<typeof getRecentEvents>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentEvents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getRecentEvents>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetRecentEventsQueryResult = NonNullable<Awaited<ReturnType<typeof getRecentEvents>>>;
export type GetRecentEventsQueryError = ErrorType<unknown>;
/**
 * @summary Get recent game events / activity feed
 */
export declare function useGetRecentEvents<TData = Awaited<ReturnType<typeof getRecentEvents>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentEvents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getBankLoanUrl: () => string;
/**
 * @summary Take a loan from bank (max 1000)
 */
export declare const bankLoan: (loanInput: LoanInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getBankLoanMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankLoan>>, TError, {
        data: BodyType<LoanInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof bankLoan>>, TError, {
    data: BodyType<LoanInput>;
}, TContext>;
export type BankLoanMutationResult = NonNullable<Awaited<ReturnType<typeof bankLoan>>>;
export type BankLoanMutationBody = BodyType<LoanInput>;
export type BankLoanMutationError = ErrorType<unknown>;
/**
* @summary Take a loan from bank (max 1000)
*/
export declare const useBankLoan: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankLoan>>, TError, {
        data: BodyType<LoanInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof bankLoan>>, TError, {
    data: BodyType<LoanInput>;
}, TContext>;
export declare const getBankRepayLoanUrl: () => string;
/**
 * @summary Repay loan (loan + 25% interest)
 */
export declare const bankRepayLoan: (playerAction: PlayerAction, options?: RequestInit) => Promise<ActionResult>;
export declare const getBankRepayLoanMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankRepayLoan>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof bankRepayLoan>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export type BankRepayLoanMutationResult = NonNullable<Awaited<ReturnType<typeof bankRepayLoan>>>;
export type BankRepayLoanMutationBody = BodyType<PlayerAction>;
export type BankRepayLoanMutationError = ErrorType<unknown>;
/**
* @summary Repay loan (loan + 25% interest)
*/
export declare const useBankRepayLoan: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankRepayLoan>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof bankRepayLoan>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export declare const getBankChangePasswordUrl: () => string;
/**
 * @summary Change bank password for 100$
 */
export declare const bankChangePassword: (bankPasswordChangeInput: BankPasswordChangeInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getBankChangePasswordMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankChangePassword>>, TError, {
        data: BodyType<BankPasswordChangeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof bankChangePassword>>, TError, {
    data: BodyType<BankPasswordChangeInput>;
}, TContext>;
export type BankChangePasswordMutationResult = NonNullable<Awaited<ReturnType<typeof bankChangePassword>>>;
export type BankChangePasswordMutationBody = BodyType<BankPasswordChangeInput>;
export type BankChangePasswordMutationError = ErrorType<unknown>;
/**
* @summary Change bank password for 100$
*/
export declare const useBankChangePassword: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof bankChangePassword>>, TError, {
        data: BodyType<BankPasswordChangeInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof bankChangePassword>>, TError, {
    data: BodyType<BankPasswordChangeInput>;
}, TContext>;
export declare const getTransferMoneyUrl: () => string;
/**
 * @summary Transfer money to another player
 */
export declare const transferMoney: (transferInput: TransferInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getTransferMoneyMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof transferMoney>>, TError, {
        data: BodyType<TransferInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof transferMoney>>, TError, {
    data: BodyType<TransferInput>;
}, TContext>;
export type TransferMoneyMutationResult = NonNullable<Awaited<ReturnType<typeof transferMoney>>>;
export type TransferMoneyMutationBody = BodyType<TransferInput>;
export type TransferMoneyMutationError = ErrorType<unknown>;
/**
* @summary Transfer money to another player
*/
export declare const useTransferMoney: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof transferMoney>>, TError, {
        data: BodyType<TransferInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof transferMoney>>, TError, {
    data: BodyType<TransferInput>;
}, TContext>;
export declare const getUpdateProfileUrl: () => string;
/**
 * @summary Update player profile (name and image)
 */
export declare const updateProfile: (updateProfileInput: UpdateProfileInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getUpdateProfileMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProfile>>, TError, {
        data: BodyType<UpdateProfileInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateProfile>>, TError, {
    data: BodyType<UpdateProfileInput>;
}, TContext>;
export type UpdateProfileMutationResult = NonNullable<Awaited<ReturnType<typeof updateProfile>>>;
export type UpdateProfileMutationBody = BodyType<UpdateProfileInput>;
export type UpdateProfileMutationError = ErrorType<unknown>;
/**
* @summary Update player profile (name and image)
*/
export declare const useUpdateProfile: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateProfile>>, TError, {
        data: BodyType<UpdateProfileInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateProfile>>, TError, {
    data: BodyType<UpdateProfileInput>;
}, TContext>;
export declare const getListGangsUrl: () => string;
/**
 * @summary List all gangs and alliances
 */
export declare const listGangs: (options?: RequestInit) => Promise<Gang[]>;
export declare const getListGangsQueryKey: () => readonly ["/api/game/gangs"];
export declare const getListGangsQueryOptions: <TData = Awaited<ReturnType<typeof listGangs>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listGangs>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listGangs>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListGangsQueryResult = NonNullable<Awaited<ReturnType<typeof listGangs>>>;
export type ListGangsQueryError = ErrorType<unknown>;
/**
 * @summary List all gangs and alliances
 */
export declare function useListGangs<TData = Awaited<ReturnType<typeof listGangs>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listGangs>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getCreateGangUrl: () => string;
/**
 * @summary Create a new gang or alliance (costs 3000$)
 */
export declare const createGang: (createGangInput: CreateGangInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getCreateGangMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createGang>>, TError, {
        data: BodyType<CreateGangInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createGang>>, TError, {
    data: BodyType<CreateGangInput>;
}, TContext>;
export type CreateGangMutationResult = NonNullable<Awaited<ReturnType<typeof createGang>>>;
export type CreateGangMutationBody = BodyType<CreateGangInput>;
export type CreateGangMutationError = ErrorType<unknown>;
/**
* @summary Create a new gang or alliance (costs 3000$)
*/
export declare const useCreateGang: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createGang>>, TError, {
        data: BodyType<CreateGangInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createGang>>, TError, {
    data: BodyType<CreateGangInput>;
}, TContext>;
export declare const getInviteToGangUrl: () => string;
/**
 * @summary Invite a player to your gang/alliance
 */
export declare const inviteToGang: (gangInviteInput: GangInviteInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getInviteToGangMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof inviteToGang>>, TError, {
        data: BodyType<GangInviteInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof inviteToGang>>, TError, {
    data: BodyType<GangInviteInput>;
}, TContext>;
export type InviteToGangMutationResult = NonNullable<Awaited<ReturnType<typeof inviteToGang>>>;
export type InviteToGangMutationBody = BodyType<GangInviteInput>;
export type InviteToGangMutationError = ErrorType<unknown>;
/**
* @summary Invite a player to your gang/alliance
*/
export declare const useInviteToGang: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof inviteToGang>>, TError, {
        data: BodyType<GangInviteInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof inviteToGang>>, TError, {
    data: BodyType<GangInviteInput>;
}, TContext>;
export declare const getRespondGangInviteUrl: () => string;
/**
 * @summary Accept or reject a gang invitation
 */
export declare const respondGangInvite: (respondGangInviteInput: RespondGangInviteInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getRespondGangInviteMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof respondGangInvite>>, TError, {
        data: BodyType<RespondGangInviteInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof respondGangInvite>>, TError, {
    data: BodyType<RespondGangInviteInput>;
}, TContext>;
export type RespondGangInviteMutationResult = NonNullable<Awaited<ReturnType<typeof respondGangInvite>>>;
export type RespondGangInviteMutationBody = BodyType<RespondGangInviteInput>;
export type RespondGangInviteMutationError = ErrorType<unknown>;
/**
* @summary Accept or reject a gang invitation
*/
export declare const useRespondGangInvite: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof respondGangInvite>>, TError, {
        data: BodyType<RespondGangInviteInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof respondGangInvite>>, TError, {
    data: BodyType<RespondGangInviteInput>;
}, TContext>;
export declare const getUpdateGangImageUrl: () => string;
/**
 * @summary Update gang/alliance image (leader only)
 */
export declare const updateGangImage: (updateGangImageInput: UpdateGangImageInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getUpdateGangImageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateGangImage>>, TError, {
        data: BodyType<UpdateGangImageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateGangImage>>, TError, {
    data: BodyType<UpdateGangImageInput>;
}, TContext>;
export type UpdateGangImageMutationResult = NonNullable<Awaited<ReturnType<typeof updateGangImage>>>;
export type UpdateGangImageMutationBody = BodyType<UpdateGangImageInput>;
export type UpdateGangImageMutationError = ErrorType<unknown>;
/**
* @summary Update gang/alliance image (leader only)
*/
export declare const useUpdateGangImage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateGangImage>>, TError, {
        data: BodyType<UpdateGangImageInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateGangImage>>, TError, {
    data: BodyType<UpdateGangImageInput>;
}, TContext>;
export declare const getLeaveGangUrl: () => string;
/**
 * @summary Leave current gang/alliance
 */
export declare const leaveGang: (playerAction: PlayerAction, options?: RequestInit) => Promise<ActionResult>;
export declare const getLeaveGangMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof leaveGang>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof leaveGang>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export type LeaveGangMutationResult = NonNullable<Awaited<ReturnType<typeof leaveGang>>>;
export type LeaveGangMutationBody = BodyType<PlayerAction>;
export type LeaveGangMutationError = ErrorType<unknown>;
/**
* @summary Leave current gang/alliance
*/
export declare const useLeaveGang: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof leaveGang>>, TError, {
        data: BodyType<PlayerAction>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof leaveGang>>, TError, {
    data: BodyType<PlayerAction>;
}, TContext>;
export declare const getGetGangInvitesUrl: (playerId: number) => string;
/**
 * @summary Get pending gang invites for a player
 */
export declare const getGangInvites: (playerId: number, options?: RequestInit) => Promise<GangInvite[]>;
export declare const getGetGangInvitesQueryKey: (playerId: number) => readonly [`/api/game/gangs/invites/${number}`];
export declare const getGetGangInvitesQueryOptions: <TData = Awaited<ReturnType<typeof getGangInvites>>, TError = ErrorType<unknown>>(playerId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getGangInvites>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getGangInvites>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetGangInvitesQueryResult = NonNullable<Awaited<ReturnType<typeof getGangInvites>>>;
export type GetGangInvitesQueryError = ErrorType<unknown>;
/**
 * @summary Get pending gang invites for a player
 */
export declare function useGetGangInvites<TData = Awaited<ReturnType<typeof getGangInvites>>, TError = ErrorType<unknown>>(playerId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getGangInvites>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetGangUrl: (gangId: number) => string;
/**
 * @summary Get gang/alliance details with members
 */
export declare const getGang: (gangId: number, options?: RequestInit) => Promise<GangDetail>;
export declare const getGetGangQueryKey: (gangId: number) => readonly [`/api/game/gangs/${number}`];
export declare const getGetGangQueryOptions: <TData = Awaited<ReturnType<typeof getGang>>, TError = ErrorType<unknown>>(gangId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getGang>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getGang>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetGangQueryResult = NonNullable<Awaited<ReturnType<typeof getGang>>>;
export type GetGangQueryError = ErrorType<unknown>;
/**
 * @summary Get gang/alliance details with members
 */
export declare function useGetGang<TData = Awaited<ReturnType<typeof getGang>>, TError = ErrorType<unknown>>(gangId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getGang>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetPlayerMissionsUrl: (playerId: number) => string;
/**
 * @summary Get current daily and weekly missions for a player
 */
export declare const getPlayerMissions: (playerId: number, options?: RequestInit) => Promise<PlayerMission[]>;
export declare const getGetPlayerMissionsQueryKey: (playerId: number) => readonly [`/api/game/missions/${number}`];
export declare const getGetPlayerMissionsQueryOptions: <TData = Awaited<ReturnType<typeof getPlayerMissions>>, TError = ErrorType<unknown>>(playerId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPlayerMissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getPlayerMissions>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetPlayerMissionsQueryResult = NonNullable<Awaited<ReturnType<typeof getPlayerMissions>>>;
export type GetPlayerMissionsQueryError = ErrorType<unknown>;
/**
 * @summary Get current daily and weekly missions for a player
 */
export declare function useGetPlayerMissions<TData = Awaited<ReturnType<typeof getPlayerMissions>>, TError = ErrorType<unknown>>(playerId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPlayerMissions>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getClaimMissionUrl: () => string;
/**
 * @summary Claim reward for a completed mission
 */
export declare const claimMission: (claimMissionInput: ClaimMissionInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getClaimMissionMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof claimMission>>, TError, {
        data: BodyType<ClaimMissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof claimMission>>, TError, {
    data: BodyType<ClaimMissionInput>;
}, TContext>;
export type ClaimMissionMutationResult = NonNullable<Awaited<ReturnType<typeof claimMission>>>;
export type ClaimMissionMutationBody = BodyType<ClaimMissionInput>;
export type ClaimMissionMutationError = ErrorType<unknown>;
/**
* @summary Claim reward for a completed mission
*/
export declare const useClaimMission: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof claimMission>>, TError, {
        data: BodyType<ClaimMissionInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof claimMission>>, TError, {
    data: BodyType<ClaimMissionInput>;
}, TContext>;
export declare const getListPendingPlayersUrl: (params: ListPendingPlayersParams) => string;
/**
 * @summary List pending player account requests
 */
export declare const listPendingPlayers: (params: ListPendingPlayersParams, options?: RequestInit) => Promise<PendingPlayer[]>;
export declare const getListPendingPlayersQueryKey: (params?: ListPendingPlayersParams) => readonly ["/api/admin/pending-players", ...ListPendingPlayersParams[]];
export declare const getListPendingPlayersQueryOptions: <TData = Awaited<ReturnType<typeof listPendingPlayers>>, TError = ErrorType<unknown>>(params: ListPendingPlayersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPendingPlayers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPendingPlayers>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPendingPlayersQueryResult = NonNullable<Awaited<ReturnType<typeof listPendingPlayers>>>;
export type ListPendingPlayersQueryError = ErrorType<unknown>;
/**
 * @summary List pending player account requests
 */
export declare function useListPendingPlayers<TData = Awaited<ReturnType<typeof listPendingPlayers>>, TError = ErrorType<unknown>>(params: ListPendingPlayersParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPendingPlayers>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getApprovePlayerUrl: () => string;
/**
 * @summary Approve a pending player account
 */
export declare const approvePlayer: (adminPendingPlayerInput: AdminPendingPlayerInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getApprovePlayerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof approvePlayer>>, TError, {
        data: BodyType<AdminPendingPlayerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof approvePlayer>>, TError, {
    data: BodyType<AdminPendingPlayerInput>;
}, TContext>;
export type ApprovePlayerMutationResult = NonNullable<Awaited<ReturnType<typeof approvePlayer>>>;
export type ApprovePlayerMutationBody = BodyType<AdminPendingPlayerInput>;
export type ApprovePlayerMutationError = ErrorType<unknown>;
/**
* @summary Approve a pending player account
*/
export declare const useApprovePlayer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof approvePlayer>>, TError, {
        data: BodyType<AdminPendingPlayerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof approvePlayer>>, TError, {
    data: BodyType<AdminPendingPlayerInput>;
}, TContext>;
export declare const getRejectPlayerUrl: () => string;
/**
 * @summary Reject a pending player account request
 */
export declare const rejectPlayer: (adminPendingPlayerInput: AdminPendingPlayerInput, options?: RequestInit) => Promise<ActionResult>;
export declare const getRejectPlayerMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof rejectPlayer>>, TError, {
        data: BodyType<AdminPendingPlayerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof rejectPlayer>>, TError, {
    data: BodyType<AdminPendingPlayerInput>;
}, TContext>;
export type RejectPlayerMutationResult = NonNullable<Awaited<ReturnType<typeof rejectPlayer>>>;
export type RejectPlayerMutationBody = BodyType<AdminPendingPlayerInput>;
export type RejectPlayerMutationError = ErrorType<unknown>;
/**
* @summary Reject a pending player account request
*/
export declare const useRejectPlayer: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof rejectPlayer>>, TError, {
        data: BodyType<AdminPendingPlayerInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof rejectPlayer>>, TError, {
    data: BodyType<AdminPendingPlayerInput>;
}, TContext>;
export declare const getListPlayersFullUrl: (params: ListPlayersFullParams) => string;
/**
 * @summary List all players with real (unmasked) balances
 */
export declare const listPlayersFull: (params: ListPlayersFullParams, options?: RequestInit) => Promise<AdminPlayerFull[]>;
export declare const getListPlayersFullQueryKey: (params?: ListPlayersFullParams) => readonly ["/api/admin/players-full", ...ListPlayersFullParams[]];
export declare const getListPlayersFullQueryOptions: <TData = Awaited<ReturnType<typeof listPlayersFull>>, TError = ErrorType<unknown>>(params: ListPlayersFullParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPlayersFull>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPlayersFull>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPlayersFullQueryResult = NonNullable<Awaited<ReturnType<typeof listPlayersFull>>>;
export type ListPlayersFullQueryError = ErrorType<unknown>;
/**
 * @summary List all players with real (unmasked) balances
 */
export declare function useListPlayersFull<TData = Awaited<ReturnType<typeof listPlayersFull>>, TError = ErrorType<unknown>>(params: ListPlayersFullParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPlayersFull>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map