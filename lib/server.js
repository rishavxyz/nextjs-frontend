import { decrypt, encrypt } from "./crypto-client"

class Server {
  #api = {
    post: {
      registerOrLoginVisitor: "/register-or-login-visitor",
      gameListByName: "/game-list-by-name",
      listGameCatAndTech: "/list-game-cat-and-tech",
      gameDetailsByName: "/game-details-by-name",
      visitorLikeDislikeGames: "/visitor-like-dislike-games",
      getOtpByPhonenumber: "/get-otp-by-phonenumber",
      verifyVisitorsOtp: "/verify-visitors-otp",
      saveGameSession: "/save-game-session",
      getLeaderboardIndianData: "/get-leaderboard-indian-data",
      getLeaderboardData: "/get-leaderboard-data",
      visitorPlayingData: "/visitor-playing-data",
      updateFavGameStatus: "/update-fav-game-status",
      removeGameFromRecentPlayedList: "/remove-game-from-recent-played-list",
      getAdvertisementListForFrontend: "/get-advertisement-list-for-frontend",
      verifyUserName: "/verify-user-name",
      addVisitorFeedback: "/add-visitor-feedback",
      saveVisitorGameState: "/save-visitor-game-state",
      getVisitorGameState: "/get-visitor-game-state",
      editVisitorProfile: "/edit-visitor-profile",
      applyReferralCode: "/apply-referral-code",
      claimReward: "/claim-reward",
      verifyClaimOtp: "/verify-claim-otp",
      getRewardListForFrontend: "/get-reward-list-for-frontend",
      getAllNotificationTypeListForFrontend:
        "/get-all-notification-type-list-for-frontend",
      getVisitorNotifications: "/get-visitor-notifications",
      deleteVisitorNotifications: "/delete-visitor-notifications",
      getOtherMetaDataListForFrontend: "/get-other-meta-data-list-for-frontend",
      submitVisitorTicket: "/submit-visitor-ticket",
    },
    get: {
      searchGameGlobally: "/search-game-globally",
      recentlyPlayedGames: "/recently-played-games",
      categorywiseGame: "/categorywise-game",
      suggestGames: "/suggest-games",
      listNewlyAddedGames: "/list-newly-added-games",
      updatedGameList: "/updated-game-list",
      getVisitorProfile: "/get-visitor-profile",
      favGamesListByVisitor: "/fav-games-list-by-visitor",
      getGameFeedbackFrontend: "/get-game-feedback-frontend",
      getSuggestGame: "/get-suggest-game",
      getVisitorCountOnGamePanel: "/get-visitor-count-on-game-panel",
      getVisitorMultipleRewardList: "/get-visitor-multiple-reward-list",
      getReferralCodeUsedList: "/get-referral-code-used-list",
    },
  }
  #apiBaseUrl = ""
  #signingServiceUrl = ""

  constructor() {
    this.#signingServiceUrl = process.env.NEXT_PUBLIC_SERVICE_URL || ""
    this.#apiBaseUrl = process.env.NEXT_PUBLIC_BASE_URL || ""
  }

  /**
   *
   * @param {string} path
   * @param {RequestInit} options
   * @returns
   */
  async GetData(path, options = {}) {
    const clientId = "playzhub" // or retrieve dynamically if needed
    const method = options.method || "GET"

    const originalHeaders =
      options.headers instanceof Headers
        ? Object.fromEntries(options.headers.entries())
        : options.headers || {}

    let signedHeaders = {}

    try {
      // Step 1: Get signed headers
      const payload = encrypt(JSON.stringify({ clientId, method, path }))
      const signRes = await fetch(this.#signingServiceUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload: payload }),
      })
      const data = await signRes.json()
      const {
        clientId: id,
        timestamp,
        nonce,
        signature,
      } = JSON.parse(decrypt(data.payload))

      // Step 2: Call actual API with signed headers
      signedHeaders = {
        "x-client-id": id,
        "x-timestamp": timestamp,
        "x-nonce": nonce,
        "x-signature": signature,
        ...originalHeaders,
      }
    } catch (error) {
      signedHeaders = {
        "x-client-id": "NIL",
        "x-timestamp": "NIL",
        "x-nonce": "NIL",
        "x-signature": "NIL",
        ...originalHeaders,
      }
    }

    const prefix = ""
    try {
      const request = await fetch(this.#apiBaseUrl + prefix + path, {
        method: "GET",
        ...options,
        headers: signedHeaders,
      })
      const result = await request.json()

      if ([400, 401, 403, 404, 406].includes(request.status) || result.error) {
        throw result
      }
      return result
    } catch (err) {
      throw err
    }
  }

  /**
   * @param {string|null} contentType
   * @param {string|undefined|boolean|null} token
   * @returns {Headers}
   */
  getHeaders(contentType, token = this.getToken()) {
    const headers = new Headers()

    if (token) headers.append("Authorization", `Bearer ${token}`)

    if (!contentType) {
      headers.append("Content-Type", "application/json")
    } else if (contentType !== "formdata") {
      headers.append("Content-Type", contentType)
    }

    headers.append("origin", "https://playzhub.com")
    headers.append("referer", "https://playzhub.com")

    return headers
  }

  /**
   * Get the auth token from localStorage
   * @returns {string|undefined}
   */
  getToken() {
    // hack to run on server side
    if (typeof window === "undefined") return
    return (
      window.localStorage.getItem("login_token") ||
      window.localStorage.getItem("guest_token")
    )
  }

  // Call each endpoints
  async registerOrLoginVisitor(params) {
    return await this.GetData(this.#api.post.registerOrLoginVisitor, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async gameListByName(params) {
    return await this.GetData(this.#api.post.gameListByName, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "https://playzhub.com",
        referer: "https://playzhub.com",
      },
      body: JSON.stringify(params),
    })
  }

  async listGameCatAndTech() {
    return await this.GetData(this.#api.post.listGameCatAndTech, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "https://playzhub.com",
        referer: "https://playzhub.com",
      },
    })
  }

  /**
   * @param {FormData} formdata
   */
  async editVisitorProfile(formdata) {
    return await this.GetData(this.#api.post.editVisitorProfile, {
      method: "POST",
      headers: this.getHeaders("formdata"),
      body: formdata,
    })
  }

  async verifyUserName(params) {
    return await this.GetData(this.#api.post.verifyUserName, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async getOtpByPhonenumber(params) {
    return await this.GetData(this.#api.post.getOtpByPhonenumber, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async verifyVisitorsOtp(params) {
    return await this.GetData(this.#api.post.verifyVisitorsOtp, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async applyReferralCode(params) {
    return await this.GetData(this.#api.post.applyReferralCode, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async getAllNotificationTypeListForFrontend(params) {
    return await this.GetData(
      this.#api.post.getAllNotificationTypeListForFrontend,
      {
        method: "POST",
        headers: this.getHeaders(),
        body: JSON.stringify(params),
      },
    )
  }

  async notification_list(type = "") {
    return await this.GetData(this.#api.post.getVisitorNotifications, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify({ notification_type: type }),
    })
  }

  async delete_notification_list(params) {
    return await this.GetData(this.#api.post.deleteVisitorNotifications, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async get_metadata_list() {
    return await this.GetData(this.#api.post.getOtherMetaDataListForFrontend, {
      method: "POST",
      headers: this.getHeaders(null, null),
      body: JSON.stringify(params),
    })
  }

  async submit_support_ticket(params) {
    const formdata = new FormData()
    formdata.append("email", params.email)
    formdata.append("phone_number", params.phone_number)
    formdata.append("name", params.name)
    formdata.append("message", params.message)
    if (params.attachment) formdata.append("attachment", params.attachment)

    return await this.GetData(this.#api.post.submitVisitorTicket, {
      method: "POST",
      headers: this.getHeaders("formdata"),
      body: formdata,
    })
  }

  async weekly_reward_list(params) {
    return await this.GetData(this.#api.post.getRewardListForFrontend, {
      method: "POST",
      headers: this.getHeaders(null, null),
      body: JSON.stringify(params),
    })
  }

  async verify_claim_reward(params) {
    return await this.GetData(this.#api.post.verifyClaimOtp, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async claim_reward(params) {
    return await this.GetData(this.#api.post.claimReward, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async Get_game_state(params) {
    return await this.GetData(this.#api.post.getVisitorGameState, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async Set_game_state(params) {
    return await this.GetData(this.#api.post.saveVisitorGameState, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async feedback_register(params) {
    return await this.GetData(this.#api.post.addVisitorFeedback, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async custom_ads(params) {
    return await this.GetData(this.#api.post.getAdvertisementListForFrontend, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async recent_games_status(params) {
    return await this.GetData(this.#api.post.removeGameFromRecentPlayedList, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async fav_games_status(params) {
    return await this.GetData(this.#api.post.updateFavGameStatus, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async playing_history(params) {
    return await this.GetData(this.#api.post.visitorPlayingData, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async leaderboard(params, type = "global") {
    return await this.GetData(
      type == "indian"
        ? this.#api.post.getLeaderboardIndianData
        : this.#api.post.getLeaderboardData,
      {
        method: "POST",
        headers: this.getHeaders(),
        body: JSON.stringify(params),
      },
    )
  }

  async score_update(params) {
    return await this.GetData(this.#api.post.saveGameSession, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async like_dislike_action(params) {
    return await this.GetData(this.#api.post.visitorLikeDislikeGames, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  async game_details(params) {
    return await this.GetData(this.#api.post.gameDetailsByName, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(params),
    })
  }

  // get
  async categorywiseGame() {
    return await this.GetData(this.#api.get.categorywiseGame, {
      headers: this.getHeaders(),
    })
  }

  async getVisitorCountOnGamePanel() {
    return await this.GetData(this.#api.get.getVisitorCountOnGamePanel, {
      headers: this.getHeaders(),
    })
  }

  async getVisitorProfile() {
    return await this.GetData(this.#api.get.getVisitorProfile, {
      headers: this.getHeaders(),
    })
  }

  async get_referral_list() {
    return await this.GetData(this.#api.get.getReferralCodeUsedList, {
      headers: this.getHeaders(),
    })
  }

  async my_reward_list() {
    return await this.GetData(this.#api.get.getVisitorMultipleRewardList, {
      headers: this.getHeaders(),
    })
  }

  async Get_suggestions(slug) {
    return await this.GetData(
      `${this.#api.get.getSuggestGame}?search=${slug}`,
      {
        headers: this.getHeaders(),
      },
    )
  }

  async issue_list() {
    return await this.GetData(this.#api.get.getGameFeedbackFrontend, {
      headers: this.getHeaders(null, null),
    })
  }

  async fav_games() {
    return await this.GetData(this.#api.get.favGamesListByVisitor, {
      headers: this.getHeaders(),
    })
  }

  async updated_games() {
    return await this.GetData(this.#api.get.updatedGameList, {
      headers: this.getHeaders(),
    })
  }

  async new_added_games() {
    return await this.GetData(this.#api.get.listNewlyAddedGames, {
      headers: this.getHeaders(),
    })
  }

  async suggest_game_list(id) {
    return await this.GetData(`${this.#api.get.suggestGames}/${id}`, {
      headers: this.getHeaders(),
    })
  }

  async category_wise_game_list() {
    return await this.GetData(this.#api.get.categorywiseGame, {
      headers: this.getHeaders(),
    })
  }

  async recent_games() {
    return await this.GetData(this.#api.get.recentlyPlayedGames, {
      headers: this.getHeaders(),
    })
  }

  async search(slug) {
    return await this.GetData(
      `${this.#api.get.searchGameGlobally}?search=${slug}`,
      {
        headers: this.getHeaders(),
      },
    )
  }
}

const server = new Server()
export { server as Server }
export { server as auth }
